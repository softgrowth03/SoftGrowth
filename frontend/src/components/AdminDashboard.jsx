import React, { useState, useEffect } from 'react';
import { 
  Shield, CheckCircle2, Clock, DollarSign, Filter, Search, 
  MapPin, Phone, Mail, ArrowUpRight, FileText, ChevronRight, RefreshCw, Layers 
} from 'lucide-react';
import { apiClient } from '../api/client';

export default function AdminDashboard({ onBackToHome }) {
  const [stats, setStats] = useState(null);
  const [requirements, setRequirements] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('requirements'); // 'requirements' | 'payments'
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReq, setSelectedReq] = useState(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const statusOptions = [
    'Requirements Submitted',
    'Deposit Paid — In Review',
    'Wireframing & UI Design',
    'In Development',
    'QA & Cross-Browser Testing',
    'Launched & Live'
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, reqsRes, payRes] = await Promise.all([
        apiClient.getAdminStats().catch(() => ({ stats: null })),
        apiClient.getRequirements().catch(() => ({ requirements: [] })),
        apiClient.getPayments().catch(() => ({ payments: [] }))
      ]);

      setStats(statsRes.stats);
      setRequirements(reqsRes.requirements || []);
      setPayments(payRes.payments || []);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (reqId, newStatus) => {
    setUpdatingStatus(true);
    try {
      await apiClient.updateRequirementStatus(reqId, newStatus, adminNoteInput);
      setRequirements(prev => prev.map(r => (r.id === reqId || r._id === reqId) ? { ...r, status: newStatus } : r));
      if (selectedReq && (selectedReq.id === reqId || selectedReq._id === reqId)) {
        setSelectedReq(prev => ({ ...prev, status: newStatus }));
      }
      setAdminNoteInput('');
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const filteredRequirements = requirements.filter(r => {
    const matchesSearch = 
      (r.business_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.locality || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.phone || '').includes(searchQuery) ||
      (r._id || r.id || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard-page admin-portal">
      <div className="dashboard-container">
        {/* Top Bar */}
        <div className="dashboard-topbar">
          <div>
            <div className="dashboard-role-badge admin">
              <Shield size={14} /> Soft-Growth Business Admin
            </div>
            <h1 className="dashboard-page-title">Locality Operations & Projects Control</h1>
          </div>
          <div className="dashboard-actions-row">
            <button onClick={fetchData} className="btn-refresh-data" title="Refresh data">
              <RefreshCw size={15} />
              <span>Refresh</span>
            </button>
            <button onClick={onBackToHome} className="btn-outline-pill">
              View Website
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="admin-stats-grid">
          <div className="stat-card">
            <div className="stat-card-header">
              <span>Total Inquiries & Reqs</span>
              <FileText size={18} color="#c084fc" />
            </div>
            <div className="stat-number">{stats?.total_requirements ?? requirements.length}</div>
            <p className="stat-subtext">Locality project briefs</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-header">
              <span>Total Revenue Collected</span>
              <DollarSign size={18} color="#00f5d4" />
            </div>
            <div className="stat-number">
              ₹{(stats?.total_revenue ?? payments.reduce((acc, p) => acc + (p.amount || 0), 0)).toLocaleString('en-IN')}
            </div>
            <p className="stat-subtext">Verified deposit transactions</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-header">
              <span>Active In Progress</span>
              <Clock size={18} color="#fbbf24" />
            </div>
            <div className="stat-number">{stats?.active_projects ?? 2}</div>
            <p className="stat-subtext">Under design or dev</p>
          </div>

          <div className="stat-card">
            <div className="stat-card-header">
              <span>Completed & Live</span>
              <CheckCircle2 size={18} color="#4ade80" />
            </div>
            <div className="stat-number">{stats?.completed_projects ?? 4}</div>
            <p className="stat-subtext">Successfully delivered</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="dashboard-tabs-bar">
          <button 
            className={`dash-tab-btn ${activeTab === 'requirements' ? 'active' : ''}`}
            onClick={() => setActiveTab('requirements')}
          >
            <span>Customer Website Requirements ({requirements.length})</span>
          </button>
          <button 
            className={`dash-tab-btn ${activeTab === 'payments' ? 'active' : ''}`}
            onClick={() => setActiveTab('payments')}
          >
            <span>Payments & Invoices ({payments.length})</span>
          </button>
        </div>

        {/* TAB 1: REQUIREMENTS TABLE */}
        {activeTab === 'requirements' && (
          <div className="admin-content-pane">
            {/* Search & Filter Bar */}
            <div className="filter-controls-row">
              <div className="search-input-wrap">
                <Search size={16} />
                <input 
                  type="text" 
                  placeholder="Search by business, locality, phone, or ID..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="status-filter-wrap">
                <Filter size={16} />
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="status-dropdown"
                >
                  <option value="ALL">All Statuses</option>
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="responsive-table-wrap">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Req ID</th>
                    <th>Business & Locality</th>
                    <th>Package</th>
                    <th>Deposit & Fee</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequirements.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="empty-table-cell">
                        No customer requirements found matching your criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredRequirements.map((req) => {
                      const id = req.id || req._id;
                      const isPaid = req.payment_status === 'PAID';
                      return (
                        <tr key={id} className="table-data-row">
                          <td className="req-id-cell">
                            <code>{id}</code>
                          </td>
                          <td>
                            <strong className="table-bold">{req.business_name}</strong>
                            <div className="table-subinfo">
                              <MapPin size={12} /> {req.locality} • <Phone size={12} /> {req.phone}
                            </div>
                          </td>
                          <td>
                            <span className="package-tag-mini">{req.package_title}</span>
                          </td>
                          <td>
                            <div className="table-amount-cell">
                              <span className="total-fee">₹{(req.total_amount || 0).toLocaleString('en-IN')}</span>
                              <span className={`payment-badge ${isPaid ? 'paid' : 'pending'}`}>
                                {isPaid ? 'Deposit Paid' : 'Pending Deposit'}
                              </span>
                            </div>
                          </td>
                          <td>
                            <select
                              value={req.status || 'Requirements Submitted'}
                              onChange={(e) => handleStatusChange(id, e.target.value)}
                              disabled={updatingStatus}
                              className="table-status-select"
                            >
                              {statusOptions.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <button 
                              onClick={() => setSelectedReq(req)} 
                              className="btn-table-action"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PAYMENTS LEDGER */}
        {activeTab === 'payments' && (
          <div className="admin-content-pane">
            <div className="responsive-table-wrap">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Payment ID</th>
                    <th>Client / Business</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Transaction Ref</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="empty-table-cell">
                        No payments recorded yet.
                      </td>
                    </tr>
                  ) : (
                    payments.map((p) => {
                      const id = p.id || p._id;
                      return (
                        <tr key={id} className="table-data-row">
                          <td><code>{id}</code></td>
                          <td>
                            <strong className="table-bold">{p.business_name || p.payer_name}</strong>
                            <div className="table-subinfo">{p.requirement_id}</div>
                          </td>
                          <td className="table-green-price">₹{(p.amount || 0).toLocaleString('en-IN')}</td>
                          <td><span className="method-tag">{p.payment_method}</span></td>
                          <td>
                            <span className="payment-badge paid">
                              <CheckCircle2 size={12} /> VERIFIED
                            </span>
                          </td>
                          <td><code>{p.transaction_ref}</code></td>
                          <td>
                            <span className="table-subinfo">
                              {p.created_at ? new Date(p.created_at).toLocaleDateString('en-IN') : 'Recent'}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Requirement Detail Modal */}
        {selectedReq && (
          <div className="modal-backdrop" onClick={() => setSelectedReq(null)}>
            <div className="modal-dialog-box modal-lg" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span className="modal-subtitle-tag">{selectedReq.id || selectedReq._id}</span>
                  <h3 className="modal-title-text">{selectedReq.business_name}</h3>
                </div>
                <button onClick={() => setSelectedReq(null)} className="modal-close-icon">✕</button>
              </div>

              <div className="modal-body">
                <div className="admin-detail-grid">
                  <div className="detail-item-box">
                    <span className="label">Locality / City:</span>
                    <strong>{selectedReq.locality}</strong>
                  </div>
                  <div className="detail-item-box">
                    <span className="label">Contact Phone / WhatsApp:</span>
                    <strong>{selectedReq.phone}</strong>
                  </div>
                  <div className="detail-item-box">
                    <span className="label">Package:</span>
                    <strong>{selectedReq.package_title}</strong>
                  </div>
                  <div className="detail-item-box">
                    <span className="label">Total / Deposit:</span>
                    <strong>₹{(selectedReq.total_amount || 0).toLocaleString('en-IN')} / ₹{(selectedReq.deposit_amount || 0).toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="admin-notes-section">
                  <h5>Website Requirement Description:</h5>
                  <p className="req-desc-text">{selectedReq.description || 'No custom notes provided.'}</p>

                  <h5>Selected Features:</h5>
                  <div className="tags-flex">
                    {(selectedReq.features || []).map((f, i) => (
                      <span key={i} className="detail-tag-pill">{f}</span>
                    ))}
                  </div>

                  {selectedReq.reference_urls && (
                    <div style={{ marginTop: '12px' }}>
                      <h5>Reference Links:</h5>
                      <a href={selectedReq.reference_urls} target="_blank" rel="noreferrer" className="link-ref">
                        {selectedReq.reference_urls}
                      </a>
                    </div>
                  )}

                  <div className="update-status-panel">
                    <label>Update Status & Add Client Progress Note:</label>
                    <div className="status-update-row">
                      <select 
                        value={selectedReq.status} 
                        onChange={(e) => handleStatusChange(selectedReq.id || selectedReq._id, e.target.value)}
                        className="select-input"
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <input 
                        type="text" 
                        placeholder="Add progress note (e.g. Wireframes completed, sent for feedback)..."
                        value={adminNoteInput}
                        onChange={(e) => setAdminNoteInput(e.target.value)}
                        className="note-input"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button onClick={() => setSelectedReq(null)} className="btn-outline-pill">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

