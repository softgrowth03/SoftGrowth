import sys
import os
import json
import io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
sys.path.append('backend')
from app import app
from database import db

client = app.test_client()

print("=== 1. Testing Health Endpoint ===")
res = client.get('/api/health')
print("Status:", res.status_code, "Data:", res.get_json())
assert res.status_code == 200

print("\n=== 2. Testing Packages Endpoint ===")
res = client.get('/api/packages')
pkgs = res.get_json().get('packages', [])
print("Packages count:", len(pkgs))
for p in pkgs:
    print(f" - {p.get('title')} (₹{p.get('price'):,})")
assert len(pkgs) > 0

print("\n=== 3. Testing Services Endpoint ===")
res = client.get('/api/services')
services = res.get_json().get('services', [])
print("Services count:", len(services))
assert len(services) > 0

print("\n=== 4. Testing Admin Auth Login ===")
res = client.post('/api/auth/login', json={
    'email': 'admin@softgrowth.com',
    'password': 'admin123'
})
admin_auth = res.get_json()
admin_token = admin_auth.get('token')
print("Admin Login Status:", res.status_code, "User:", admin_auth.get('user', {}).get('name'))
assert res.status_code == 200
assert admin_token is not None

print("\n=== 5. Testing Requirement Submission ===")
req_payload = {
    'business_name': 'Sunshine Dental Clinic',
    'locality': 'Koramangala 5th Block',
    'industry': 'Health & Clinic',
    'phone': '+91 98111 22233',
    'email': 'dr.sunshine@gmail.com',
    'package_id': 'pkg-growth',
    'package_title': 'Growth Business Pro',
    'pages_count': '3-5 Pages',
    'features': ['WhatsApp Direct Chat', 'Google Maps Locality Embed', 'Online Booking / Appointment Engine'],
    'description': 'Modern dark themed website with online appointment booking for teeth whitening and consultations.',
    'total_amount': 14999,
    'deposit_amount': 4499
}
res = client.post('/api/requirements', json=req_payload)
req_data = res.get_json()
req_id = req_data.get('requirement_id')
print("Requirement Created Status:", res.status_code, "ID:", req_id)
assert res.status_code == 201
assert req_id is not None

print("\n=== 6. Testing Upfront Fee Payment ===")
pay_payload = {
    'requirement_id': req_id,
    'amount': 4499,
    'payment_method': 'UPI (Google Pay)',
    'payer_name': 'Dr. Sunshine',
    'payer_email': 'dr.sunshine@gmail.com'
}
res = client.post('/api/payments', json=pay_payload)
pay_data = res.get_json()
payment = pay_data.get('payment')
print("Payment Status:", res.status_code, "Payment ID:", payment.get('_id'), "Txn Ref:", payment.get('transaction_ref'))
assert res.status_code == 201

print("\n=== 7. Testing Admin Stats with Auth Header ===")
res = client.get('/api/admin/stats', headers={'Authorization': f'Bearer {admin_token}'})
stats = res.get_json().get('stats')
print("Admin Stats:", json.dumps(stats, indent=2))
assert res.status_code == 200
assert stats['total_revenue'] >= 4499

print("\n=== 8. Testing Admin Requirement Status Update ===")
res = client.put(f'/api/requirements/{req_id}/status', 
    headers={'Authorization': f'Bearer {admin_token}'},
    json={'status': 'Wireframing & UI Design', 'admin_notes': 'Initial mockups completed'}
)
print("Status Update:", res.status_code, res.get_json())
assert res.status_code == 200

print("\nALL BACKEND API TESTS PASSED SUCCESSFULLY! 🚀")
