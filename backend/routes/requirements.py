import uuid
from datetime import datetime
from flask import Blueprint, request, jsonify
from database import db
from routes.auth import get_current_user

requirements_bp = Blueprint('requirements', __name__)

@requirements_bp.route('/requirements', methods=['POST'])
def submit_requirement():
    data = request.get_json() or {}
    user = get_current_user()

    business_name = data.get('business_name', '').strip()
    locality = data.get('locality', '').strip()
    industry = data.get('industry', '').strip()
    contact_phone = data.get('phone', '').strip()
    contact_email = data.get('email', '').strip().lower()

    if not business_name or not locality or not contact_phone:
        return jsonify({'error': 'Business name, locality, and phone number are required.'}), 400

    if not contact_email and user:
        contact_email = user.get('email', '')

    package_id = data.get('package_id', 'custom')
    package_title = data.get('package_title', 'Custom Website')
    total_amount = float(data.get('total_amount', 0))
    deposit_amount = float(data.get('deposit_amount', 0))

    if deposit_amount <= 0:
        deposit_amount = round(total_amount * 0.3) if total_amount > 0 else 2000

    req_id = f"REQ-{datetime.utcnow().strftime('%Y%m')}-{uuid.uuid4().hex[:6].upper()}"

    doc = {
        '_id': req_id,
        'user_id': user['_id'] if user else 'guest',
        'user_name': user.get('name') if user else data.get('contact_name', 'Client'),
        'user_email': contact_email,
        'business_name': business_name,
        'locality': locality,
        'industry': industry,
        'phone': contact_phone,
        'package_id': package_id,
        'package_title': package_title,
        'pages_count': data.get('pages_count', '3-5'),
        'features': data.get('features', []),
        'description': data.get('description', ''),
        'reference_urls': data.get('reference_urls', ''),
        'target_deadline': data.get('target_deadline', 'Standard'),
        'total_amount': total_amount,
        'deposit_amount': deposit_amount,
        'payment_status': 'PENDING_DEPOSIT',
        'status': 'Requirements Submitted',
        'timeline_events': [
            {
                'timestamp': datetime.utcnow().isoformat(),
                'title': 'Requirement Submitted',
                'description': 'Website project requirements received by Soft-Growth team.'
            }
        ],
        'admin_notes': '',
        'created_at': datetime.utcnow().isoformat(),
        'updated_at': datetime.utcnow().isoformat()
    }

    col = db.get_collection('requirements')
    col.insert_one(doc)

    return jsonify({
        'message': 'Website requirement submitted successfully!',
        'requirement_id': req_id,
        'deposit_amount': deposit_amount,
        'total_amount': total_amount,
        'requirement': doc
    }), 201

@requirements_bp.route('/requirements', methods=['GET'])
def get_requirements():
    user = get_current_user()
    if not user:
        return jsonify({'error': 'Unauthorized. Please log in.'}), 401

    col = db.get_collection('requirements')

    if user.get('role') == 'admin':
        # Admin sees all requirements
        items = col.find(sort=[('created_at', -1)])
    else:
        # User sees requirements matching their user_id or email
        items = col.find(query={
            '$or': [
                {'user_id': user['_id']},
                {'user_email': user.get('email')}
            ]
        }, sort=[('created_at', -1)])

    cleaned = []
    for r in items:
        item = dict(r)
        item['id'] = str(item.get('_id', item.get('id', '')))
        cleaned.append(item)

    return jsonify({'requirements': cleaned})

@requirements_bp.route('/requirements/<req_id>', methods=['GET'])
def get_requirement_detail(req_id):
    user = get_current_user()
    col = db.get_collection('requirements')
    req_item = col.find_one({'_id': req_id})
    if not req_item:
        return jsonify({'error': 'Requirement not found.'}), 404

    # Authorization check
    if user and user.get('role') != 'admin':
        if req_item.get('user_id') != user['_id'] and req_item.get('user_email') != user.get('email'):
            return jsonify({'error': 'Forbidden.'}), 403

    item = dict(req_item)
    item['id'] = str(item.get('_id', item.get('id', '')))
    return jsonify({'requirement': item})

@requirements_bp.route('/requirements/<req_id>/status', methods=['PUT'])
def update_status(req_id):
    user = get_current_user()
    if not user or user.get('role') != 'admin':
        return jsonify({'error': 'Admin authorization required.'}), 403

    data = request.get_json() or {}
    new_status = data.get('status')
    admin_notes = data.get('admin_notes')

    if not new_status:
        return jsonify({'error': 'Status is required.'}), 400

    col = db.get_collection('requirements')
    current_doc = col.find_one({'_id': req_id})
    if not current_doc:
        return jsonify({'error': 'Requirement not found.'}), 404

    timeline = current_doc.get('timeline_events', [])
    timeline.append({
        'timestamp': datetime.utcnow().isoformat(),
        'title': f'Status Updated: {new_status}',
        'description': admin_notes or f'Project transitioned to {new_status}'
    })

    update_fields = {
        'status': new_status,
        'timeline_events': timeline,
        'updated_at': datetime.utcnow().isoformat()
    }
    if admin_notes is not None:
        update_fields['admin_notes'] = admin_notes

    col.update_one({'_id': req_id}, {'$set': update_fields})

    return jsonify({'message': 'Status updated successfully!', 'status': new_status})

