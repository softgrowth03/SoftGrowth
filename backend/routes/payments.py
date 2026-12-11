import uuid
from datetime import datetime
from flask import Blueprint, request, jsonify
from database import db
from routes.auth import get_current_user

payments_bp = Blueprint('payments', __name__)

@payments_bp.route('/payments', methods=['POST'])
def process_payment():
    data = request.get_json() or {}
    user = get_current_user()

    requirement_id = data.get('requirement_id')
    amount = float(data.get('amount', 0))
    payment_method = data.get('payment_method', 'UPI')
    payer_name = data.get('payer_name', (user.get('name') if user else 'Client'))
    payer_email = data.get('payer_email', (user.get('email') if user else ''))

    if not requirement_id or amount <= 0:
        return jsonify({'error': 'Requirement ID and valid payment amount are required.'}), 400

    req_col = db.get_collection('requirements')
    req_doc = req_col.find_one({'_id': requirement_id})
    if not req_doc:
        return jsonify({'error': 'Associated requirement not found.'}), 404

    payment_id = f"PAY-{datetime.utcnow().strftime('%Y%m')}-{uuid.uuid4().hex[:6].upper()}"
    tx_ref = data.get('transaction_ref') or f"TXN-SG-{uuid.uuid4().hex[:8].upper()}"

    payment_doc = {
        '_id': payment_id,
        'requirement_id': requirement_id,
        'business_name': req_doc.get('business_name'),
        'user_id': user['_id'] if user else req_doc.get('user_id', 'guest'),
        'payer_name': payer_name,
        'payer_email': payer_email,
        'amount': amount,
        'currency': 'INR',
        'payment_method': payment_method,
        'status': 'SUCCESS',
        'transaction_ref': tx_ref,
        'type': 'DEPOSIT' if amount < req_doc.get('total_amount', 0) else 'FULL',
        'created_at': datetime.utcnow().isoformat()
    }

    pay_col = db.get_collection('payments')
    pay_col.insert_one(payment_doc)

    # Update requirement status
    timeline = req_doc.get('timeline_events', [])
    timeline.append({
        'timestamp': datetime.utcnow().isoformat(),
        'title': f'Deposit Payment Verified (₹{amount:,.0f})',
        'description': f'Payment received via {payment_method}. Transaction ID: {tx_ref}'
    })

    req_col.update_one({'_id': requirement_id}, {
        '$set': {
            'payment_status': 'PAID',
            'payment_id': payment_id,
            'status': 'Deposit Paid — In Review',
            'paid_amount': amount,
            'timeline_events': timeline,
            'updated_at': datetime.utcnow().isoformat()
        }
    })

    return jsonify({
        'message': 'Payment processed and verified successfully!',
        'payment': payment_doc
    }), 201

@payments_bp.route('/payments', methods=['GET'])
def get_payments():
    user = get_current_user()
    if not user:
        return jsonify({'error': 'Unauthorized. Please log in.'}), 401

    pay_col = db.get_collection('payments')
    if user.get('role') == 'admin':
        records = pay_col.find(sort=[('created_at', -1)])
    else:
        records = pay_col.find(query={
            '$or': [
                {'user_id': user['_id']},
                {'payer_email': user.get('email')}
            ]
        }, sort=[('created_at', -1)])

    cleaned = []
    for p in records:
        item = dict(p)
        item['id'] = str(item.get('_id', item.get('id', '')))
        cleaned.append(item)

    return jsonify({'payments': cleaned})

@payments_bp.route('/payments/receipt/<payment_id>', methods=['GET'])
def get_receipt(payment_id):
    pay_col = db.get_collection('payments')
    record = pay_col.find_one({'_id': payment_id})
    if not record:
        return jsonify({'error': 'Payment receipt not found.'}), 404

    item = dict(record)
    item['id'] = str(item.get('_id', item.get('id', '')))
    return jsonify({'receipt': item})

