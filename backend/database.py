import json
import os
import uuid
from datetime import datetime
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from werkzeug.security import generate_password_hash
from config import Config

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')
os.makedirs(DATA_DIR, exist_ok=True)
FALLBACK_FILE = os.path.join(DATA_DIR, 'db.json')

class JSONCollection:
    def __init__(self, name, db_manager):
        self.name = name
        self.db_manager = db_manager

    def _matches(self, doc, query):
        if not query:
            return True
        for key, value in query.items():
            if key == '$or':
                if not any(self._matches(doc, q) for q in value):
                    return False
            elif key == '$and':
                if not all(self._matches(doc, q) for q in value):
                    return False
            elif isinstance(value, dict) and '$in' in value:
                if doc.get(key) not in value['$in']:
                    return False
            elif doc.get(key) != value:
                return False
        return True

    def find(self, query=None, *args, sort=None):
        data = self.db_manager.get_collection_data(self.name)
        results = [dict(doc) for doc in data if self._matches(doc, query)]
        if args and isinstance(args[0], dict):
            projection = args[0]
            for doc in results:
                for k, v in projection.items():
                    if v == 0 and k in doc:
                        del doc[k]
        elif args and isinstance(args[0], (list, tuple)):
            sort = args[0]
        if sort:
            for field, direction in reversed(sort):
                results.sort(key=lambda x: x.get(field, ''), reverse=(direction < 0))
        return results

    def find_one(self, query=None):
        results = self.find(query)
        return results[0] if results else None

    def insert_one(self, doc):
        doc_copy = dict(doc)
        if '_id' not in doc_copy:
            doc_copy['_id'] = str(uuid.uuid4())
        if 'created_at' not in doc_copy:
            doc_copy['created_at'] = datetime.utcnow().isoformat()
        data = self.db_manager.get_collection_data(self.name)
        data.append(doc_copy)
        self.db_manager.save_collection_data(self.name, data)
        class InsertResult:
            def __init__(self, inserted_id):
                self.inserted_id = inserted_id
        return InsertResult(doc_copy['_id'])

    def update_one(self, query, update):
        data = self.db_manager.get_collection_data(self.name)
        modified_count = 0
        for doc in data:
            if self._matches(doc, query):
                if '$set' in update:
                    for k, v in update['$set'].items():
                        doc[k] = v
                    doc['updated_at'] = datetime.utcnow().isoformat()
                    modified_count += 1
                break
        if modified_count > 0:
            self.db_manager.save_collection_data(self.name, data)
        class UpdateResult:
            def __init__(self, modified_count):
                self.modified_count = modified_count
        return UpdateResult(modified_count)

    def delete_one(self, query):
        data = self.db_manager.get_collection_data(self.name)
        new_data = []
        deleted = False
        for doc in data:
            if not deleted and self._matches(doc, query):
                deleted = True
                continue
            new_data.append(doc)
        if deleted:
            self.db_manager.save_collection_data(self.name, new_data)
        class DeleteResult:
            def __init__(self, deleted_count):
                self.deleted_count = 1 if deleted else 0
        return DeleteResult(1 if deleted else 0)

    def delete_many(self, query):
        data = self.db_manager.get_collection_data(self.name)
        new_data = [doc for doc in data if not self._matches(doc, query)]
        deleted_count = len(data) - len(new_data)
        if deleted_count > 0:
            self.db_manager.save_collection_data(self.name, new_data)
        class DeleteResult:
            def __init__(self, deleted_count):
                self.deleted_count = deleted_count
        return DeleteResult(deleted_count)

    def count_documents(self, query=None):
        return len(self.find(query))


class DatabaseManager:
    def __init__(self):
        self.client = None
        self.mongo_db = None
        self.is_mongo = False
        self._fallback_data = {}
        self.init_db()

    def init_db(self):
        mongo_uri = Config.MONGO_URI
        masked_uri = mongo_uri.split('@')[-1] if '@' in mongo_uri else mongo_uri
        try:
            print(f"Connecting to MongoDB at ...@{masked_uri}...")
            timeout = 10000 if 'mongodb+srv' in mongo_uri else 2000
            self.client = MongoClient(mongo_uri, serverSelectionTimeoutMS=timeout, connectTimeoutMS=timeout)
            self.client.admin.command('ping')
            try:
                self.mongo_db = self.client.get_default_database()
            except Exception:
                self.mongo_db = self.client.get_database('softgrowth')
            self.is_mongo = True
            print(f"Successfully connected to native MongoDB! Database: {self.mongo_db.name}")
        except (ConnectionFailure, ServerSelectionTimeoutError, Exception) as e:
            print(f"MongoDB not reachable ({e}). Initializing JSON-backed persistence at {FALLBACK_FILE}")
            self.is_mongo = False
            self.load_fallback_data()

        self.seed_defaults()

    def load_fallback_data(self):
        if os.path.exists(FALLBACK_FILE):
            try:
                with open(FALLBACK_FILE, 'r', encoding='utf-8') as f:
                    self._fallback_data = json.load(f)
            except Exception:
                self._fallback_data = {}
        else:
            self._fallback_data = {}

    def get_collection_data(self, name):
        return self._fallback_data.setdefault(name, [])

    def save_collection_data(self, name, data):
        self._fallback_data[name] = data
        try:
            with open(FALLBACK_FILE, 'w', encoding='utf-8') as f:
                json.dump(self._fallback_data, f, indent=2, ensure_ascii=False)
        except Exception as e:
            print(f"Error saving fallback database: {e}")

    def get_collection(self, name):
        if self.is_mongo and self.mongo_db is not None:
            return self.mongo_db[name]
        return JSONCollection(name, self)

    def seed_defaults(self):
        users_col = self.get_collection('users')
        admin = users_col.find_one({'email': Config.ADMIN_EMAIL})
        if not admin:
            users_col.insert_one({
                '_id': 'usr-admin-001',
                'name': 'Soft-Growth Admin',
                'email': Config.ADMIN_EMAIL,
                'password_hash': generate_password_hash(Config.ADMIN_PASSWORD),
                'role': 'admin',
                'phone': '+91 9052743029',
                'locality': 'Studio HQ',
                'created_at': datetime.utcnow().isoformat()
            })
            print(f"Admin account created: {Config.ADMIN_EMAIL} / {Config.ADMIN_PASSWORD}")
        else:
            if admin.get('phone') != '+91 9052743029':
                users_col.update_one({'email': Config.ADMIN_EMAIL}, {'$set': {'phone': '+91 9052743029', 'locality': 'Studio HQ'}})

        # Clean up any legacy dummy user accounts
        users_col.delete_many({'email': 'client@demo.com'})

        packages_col = self.get_collection('packages')
        if packages_col.count_documents({}) == 0:
            sample_packages = [
                {
                    '_id': 'pkg-starter',
                    'title': 'Starter Business Website',
                    'badge': 'Essential Web Presence',
                    'price': 6999,
                    'currency': 'INR',
                    'deposit_rate': 0.30,
                    'deposit_amount': 2099,
                    'delivery_days': '4-5 Days',
                    'popular': False,
                    'description': 'High-converting, mobile-responsive website designed to showcase your services, capture leads, and establish local authority.',
                    'features': [
                        '1 to 4 Handcrafted Responsive Pages',
                        '100% Mobile & Tablet Responsive UI',
                        'Direct WhatsApp Click-to-Chat & Call Button',
                        'Google Maps Locality Embed & Basic SEO',
                        'Contact & Enquiry Form with Email Alerts',
                        'Free 1 Year SSL Certificate & Domain Setup',
                        'Blazing Fast <1s Page Load Speed'
                    ]
                },
                {
                    '_id': 'pkg-growth',
                    'title': 'Growth Web & Booking Portal',
                    'badge': 'Most Popular for Clinics & Services',
                    'price': 14999,
                    'currency': 'INR',
                    'deposit_rate': 0.30,
                    'deposit_amount': 4499,
                    'delivery_days': '7-10 Days',
                    'popular': True,
                    'description': 'Feature-rich custom website with automated appointment scheduling, client booking engine, and local SEO dominance.',
                    'features': [
                        'Up to 8 Custom Designed Pages',
                        'Automated Appointment / Table Booking Engine',
                        'Dynamic Portfolio & Gallery Showcase',
                        'Google Business Profile & Local Map Pack SEO',
                        'Client Review Sliders & Social Media Feeds',
                        'Lightning Fast 99+ PageSpeed Optimization',
                        'Admin Content Dashboard Access',
                        '3 Months Free Maintenance & Updates'
                    ]
                },
                {
                    '_id': 'pkg-ecommerce',
                    'title': 'E-Commerce & Online Web Store',
                    'badge': 'Full Digital Storefront',
                    'price': 24999,
                    'currency': 'INR',
                    'deposit_rate': 0.30,
                    'deposit_amount': 7499,
                    'delivery_days': '10-14 Days',
                    'popular': False,
                    'description': 'Complete e-commerce store with product catalog, cart checkout, UPI/Card payment gateway, and WhatsApp order alerts.',
                    'features': [
                        'Full Product Catalog & Category Management',
                        'Integrated Razorpay / UPI / Card Payments',
                        'Instant WhatsApp & Email Order Alerts',
                        'Customer Login & Order Tracking Dashboard',
                        'Discount Codes & Promotional Banners',
                        'Inventory Management & Stock Tracking',
                        'Complete Source Code Handover',
                        '6 Months Technical Support'
                    ]
                },
                {
                    '_id': 'pkg-enterprise',
                    'title': 'Custom Web Application & Portal',
                    'badge': 'Scalable Web Architecture',
                    'price': 39999,
                    'currency': 'INR',
                    'deposit_rate': 0.30,
                    'deposit_amount': 11999,
                    'delivery_days': '14-18 Days',
                    'popular': False,
                    'description': 'Enterprise-grade custom web application, multi-tier client portal, SaaS dashboard, or complex operational web system.',
                    'features': [
                        'Custom Full-Stack Web App (React / Next / Node)',
                        'Role-Based User Authentication & Permissions',
                        'Custom Database Architecture & Secure APIs',
                        'Real-Time Dashboard & Reporting Tools',
                        'SMS & WhatsApp Automated Notifications',
                        'Automated Daily Cloud Backups & SSL',
                        'Complete Source Code & Intellectual Property',
                        '1-Year Dedicated Maintenance & Server Care'
                    ]
                }
            ]
            for p in sample_packages:
                packages_col.insert_one(p)

        services_col = self.get_collection('services')
        if services_col.count_documents({}) == 0:
            sample_services = [
                {
                    '_id': 'srv-custom-dev',
                    'title': 'Custom Website Development',
                    'icon': 'Code',
                    'short_desc': 'Pixel-perfect, handcrafted websites built with React and modern tech that load in milliseconds.',
                    'deliverables': ['Clean Modular Code', 'Fast Performance', 'Cross-Browser Tested', 'Zero Bloat']
                },
                {
                    '_id': 'srv-local-seo',
                    'title': 'Local SEO & Google Maps',
                    'icon': 'MapPin',
                    'short_desc': 'Ensure your business appears first when customers in your area search for your services.',
                    'deliverables': ['Google Business Optimization', 'Locality Keyword Strategy', 'Schema Markup', 'Citation Setup']
                },
                {
                    '_id': 'srv-uiux',
                    'title': 'UI / UX Design & Branding',
                    'icon': 'Palette',
                    'short_desc': 'Modern dark & neon or clean corporate aesthetics that reflect your brand and delight visitors.',
                    'deliverables': ['Interactive Prototypes', 'Brand Color Scheme', 'Typography Guide', 'Mobile-First Layouts']
                },
                {
                    '_id': 'srv-ecommerce',
                    'title': 'Local E-Commerce & Ordering',
                    'icon': 'ShoppingBag',
                    'short_desc': 'Sell directly to local customers with instant UPI, WhatsApp order pings, and delivery tracking.',
                    'deliverables': ['Seamless Checkout', 'UPI & Card Gateways', 'Order Notifications', 'Inventory Control']
                },
                {
                    '_id': 'srv-redesign',
                    'title': 'Website Revamp & Speedup',
                    'icon': 'Zap',
                    'short_desc': 'Transform an outdated, slow website into an ultra-modern conversion machine.',
                    'deliverables': ['Speed Optimization', 'Mobile Overhaul', 'SEO Retention', 'Security Hardening']
                },
                {
                    '_id': 'srv-maintenance',
                    'title': 'Hosting & Local Care Plan',
                    'icon': 'ShieldCheck',
                    'short_desc': 'Stress-free cloud hosting, daily backups, uptime monitoring, and personal on-call local support.',
                    'deliverables': ['99.9% Uptime Hosting', 'Daily Backups', 'SSL Renewal', 'Priority WhatsApp Support']
                }
            ]
            for s in sample_services:
                services_col.insert_one(s)

        # Clean up any legacy dummy project requirements or payments
        req_col = self.get_collection('requirements')
        req_col.delete_many({'user_email': {'$in': ['client@demo.com', 'dr.sunshine@gmail.com']}})
        req_col.delete_many({'_id': 'REQ-2026-001'})

        pay_col = self.get_collection('payments')
        pay_col.delete_many({'payer_email': {'$in': ['client@demo.com', 'dr.sunshine@gmail.com']}})

db = DatabaseManager()

