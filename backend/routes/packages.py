from flask import Blueprint, jsonify
from database import db

packages_bp = Blueprint('packages', __name__)

@packages_bp.route('/packages', methods=['GET'])
def get_packages():
    col = db.get_collection('packages')
    packages = col.find()
    # Convert MongoDB _id or copy cleanly
    cleaned = []
    for p in packages:
        item = dict(p)
        item['id'] = str(item.get('_id', item.get('id', '')))
        cleaned.append(item)
    return jsonify({'packages': cleaned})

@packages_bp.route('/services', methods=['GET'])
def get_services():
    col = db.get_collection('services')
    services = col.find()
    cleaned = []
    for s in services:
        item = dict(s)
        item['id'] = str(item.get('_id', item.get('id', '')))
        cleaned.append(item)
    return jsonify({'services': cleaned})

