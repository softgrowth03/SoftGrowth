import os
import uuid
from datetime import datetime
from flask import Flask, jsonify, request
from flask.json.provider import DefaultJSONProvider
from flask_cors import CORS
from bson import ObjectId
from config import Config
from database import db
from routes.auth import auth_bp
from routes.packages import packages_bp
from routes.requirements import requirements_bp
from routes.payments import payments_bp
from routes.admin import admin_bp

class CustomJSONProvider(DefaultJSONProvider):
    def default(self, obj):
        if isinstance(obj, ObjectId):
            return str(obj)
        if isinstance(obj, datetime):
            return obj.isoformat()
        return super().default(obj)

app = Flask(__name__)
app.json_provider_class = CustomJSONProvider
app.json = CustomJSONProvider(app)
app.config.from_object(Config)

# Enable Cross-Origin Resource Sharing for React frontend
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(packages_bp, url_prefix='/api')
app.register_blueprint(requirements_bp, url_prefix='/api')
app.register_blueprint(payments_bp, url_prefix='/api')
app.register_blueprint(admin_bp, url_prefix='/api/admin')

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'service': 'Soft-Growth Freelance Web Studio API',
        'database': 'Native MongoDB Atlas' if db.is_mongo else 'JSON-backed MongoDB Emulation Storage',
        'database_name': db.mongo_db.name if db.is_mongo and db.mongo_db is not None else 'db.json',
        'mongo_connected': db.is_mongo,
        'timestamp': datetime.utcnow().isoformat()
    })

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.get_json() or {}
    name = data.get('name', 'Website Visitor')
    email = data.get('email', '')
    phone = data.get('phone', '')
    raw_contact = data.get('contact', '')
    if raw_contact:
        if '@' in raw_contact:
            email = email or raw_contact
        else:
            phone = phone or raw_contact

    message = data.get('message', 'Inquiry from Call-To-Action banner')

    if not email and not phone:
        return jsonify({'error': 'Please provide either an email or phone number.'}), 400

    target_email = "softgrowth03@gmail.com"

    inquiries_col = db.get_collection('inquiries')
    inquiry_record = {
        '_id': f"INQ-{uuid.uuid4().hex[:6].upper()}",
        'name': name,
        'email': email,
        'phone': phone,
        'contact': email or phone,
        'target_email': target_email,
        'message': message,
        'created_at': datetime.utcnow().isoformat(),
        'status': 'NEW'
    }
    inquiries_col.insert_one(inquiry_record)

    # Optional server-side SMTP email notification to softgrowth03@gmail.com if credentials configured
    smtp_user = os.environ.get('GMAIL_USER') or os.environ.get('SMTP_USER')
    smtp_pass = os.environ.get('GMAIL_APP_PASSWORD') or os.environ.get('SMTP_PASS')
    if smtp_user and smtp_pass:
        try:
            import smtplib
            from email.mime.text import MIMEText
            msg = MIMEText(f"New Website Lead:\nContact: {email or phone}\nMessage: {message}\nSubmitted at: {datetime.utcnow().isoformat()}")
            msg['Subject'] = f"🚀 New Website Inquiry: {email or phone}"
            msg['From'] = smtp_user
            msg['To'] = target_email
            with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
                server.login(smtp_user, smtp_pass)
                server.sendmail(smtp_user, [target_email], msg.as_string())
        except Exception as e:
            print(f"SMTP dispatch warning: {e}")

    return jsonify({
        'message': f'Thank you! Your inquiry has been dispatched to {target_email}. Our team will contact you shortly.',
        'recipient': target_email,
        'contact': email or phone
    }), 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"Starting Soft-Growth Backend API on port {port}...")
    app.run(host='0.0.0.0', port=port, debug=Config.DEBUG)

