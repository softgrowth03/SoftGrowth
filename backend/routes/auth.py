import uuid
from datetime import datetime
from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from database import db

auth_bp = Blueprint('auth', __name__)

def get_current_user():
    auth_header = request.headers.get('Authorization', '')
    if not auth_header.startswith('Bearer '):
        return None
    token = auth_header.split(' ', 1)[1].strip()
    if not token:
        return None
    
    # Tokens are stored or formatted as token_val
    tokens_col = db.get_collection('tokens')
    token_record = tokens_col.find_one({'token': token})
    if not token_record:
        return None
    
    users_col = db.get_collection('users')
    return users_col.find_one({'_id': token_record['user_id']})

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    email = data.get('email', '').strip().lower()
    password = data.get('password', '').strip()
    name = data.get('name', '').strip()
    phone = data.get('phone', '').strip()
    locality = data.get('locality', '').strip()

    if not email or not password or not name:
        return jsonify({'error': 'Name, email, and password are required.'}), 400

    users_col = db.get_collection('users')
    existing = users_col.find_one({'email': email})
    if existing:
        return jsonify({'error': 'An account with this email already exists.'}), 409

    user_id = 'usr-' + str(uuid.uuid4())[:8]
    user_doc = {
        '_id': user_id,
        'name': name,
        'email': email,
        'password_hash': generate_password_hash(password),
        'phone': phone,
        'locality': locality,
        'role': 'user',
        'created_at': datetime.utcnow().isoformat()
    }
    users_col.insert_one(user_doc)

    token = f"sgt_{uuid.uuid4().hex}"
    tokens_col = db.get_collection('tokens')
    tokens_col.insert_one({
        'token': token,
        'user_id': user_id,
        'created_at': datetime.utcnow().isoformat()
    })

    return jsonify({
        'message': 'Account created successfully!',
        'token': token,
        'user': {
            'id': user_id,
            'name': name,
            'email': email,
            'role': 'user',
            'phone': phone,
            'locality': locality
        }
    }), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email', '').strip().lower()
    password = data.get('password', '').strip()

    if not email or not password:
        return jsonify({'error': 'Email and password are required.'}), 400

    users_col = db.get_collection('users')
    user = users_col.find_one({'email': email})

    if not user or not check_password_hash(user['password_hash'], password):
        return jsonify({'error': 'Invalid email or password.'}), 401

    token = f"sgt_{uuid.uuid4().hex}"
    tokens_col = db.get_collection('tokens')
    tokens_col.insert_one({
        'token': token,
        'user_id': user['_id'],
        'created_at': datetime.utcnow().isoformat()
    })

    return jsonify({
        'message': 'Logged in successfully!',
        'token': token,
        'user': {
            'id': str(user['_id']),
            'name': user.get('name'),
            'email': user.get('email'),
            'role': user.get('role', 'user'),
            'phone': user.get('phone', ''),
            'locality': user.get('locality', '')
        }
    })

@auth_bp.route('/me', methods=['GET'])
def me():
    user = get_current_user()
    if not user:
        return jsonify({'error': 'Unauthorized or invalid token.'}), 401

    return jsonify({
        'user': {
            'id': str(user['_id']),
            'name': user.get('name'),
            'email': user.get('email'),
            'role': user.get('role', 'user'),
            'phone': user.get('phone', ''),
            'locality': user.get('locality', '')
        }
    })

