from flask import Blueprint, jsonify
from database import db
from routes.auth import get_current_user

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/stats', methods=['GET'])
def get_stats():
    user = get_current_user()
    if not user or user.get('role') != 'admin':
        return jsonify({'error': 'Admin authorization required.'}), 403

    req_col = db.get_collection('requirements')
    pay_col = db.get_collection('payments')
    users_col = db.get_collection('users')

    requirements = list(req_col.find())
    payments = list(pay_col.find())
    users_count = users_col.count_documents({'role': 'user'})

    total_reqs = len(requirements)
    total_revenue = sum(float(p.get('amount', 0)) for p in payments)
    
    in_progress_statuses = ['Deposit Paid — In Review', 'In Development', 'Wireframing & UI', 'QA & Mobile Testing']
    active_count = sum(1 for r in requirements if r.get('status') in in_progress_statuses)
    completed_count = sum(1 for r in requirements if r.get('status') in ['Launched & Live', 'Completed'])
    pending_deposit_count = sum(1 for r in requirements if r.get('payment_status') == 'PENDING_DEPOSIT')

    # Locality breakdown
    locality_counts = {}
    for r in requirements:
        loc = r.get('locality', 'General')
        locality_counts[loc] = locality_counts.get(loc, 0) + 1

    return jsonify({
        'stats': {
            'total_requirements': total_reqs,
            'total_revenue': total_revenue,
            'active_projects': active_count,
            'completed_projects': completed_count,
            'pending_deposits': pending_deposit_count,
            'total_registered_clients': users_count,
            'localities_served': len(locality_counts),
            'locality_breakdown': locality_counts
        }
    })

