import React, { useState, useEffect } from 'react';
import { 
  User, CheckCircle2, Clock, CreditCard, Sparkles, 
  MapPin, Phone, ExternalLink, ArrowRight, ShieldCheck, Printer, RefreshCw 
} from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function UserDashboard({ onBackToHome, onOpenRequirement, onPayDeposit }) {
  const { user } = useAuth();
  const [requirements, setRequirements] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReq, setSelectedReq] = useState(null);

  const fetchUserData = async () => {
    setLoading(true);
    try {
      const [reqRes, payRes] = await Promise.all([
        apiClient.getRequirements().catch(() => ({ requirements: [] })),
        apiClient.getPayments().catch(() => ({ payments: [] }))
      ]);
      setRequirements(reqRes.requirements || []);
      setPayments(payRes.payments || []);
      if (reqRes.requirements && reqRes.requirements.length > 0) {
        setSelectedReq(reqRes.requirements[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const progressStages = [
    'Requirements Submitted',
    'Deposit Paid — In Review',
    'Wireframing & UI Design',
    'In Development',
    'QA & Cross-Browser Testing',
    'Launched & Live'
  ];

  const getStageIndex = (status) => {
    const idx = progressStages.indexOf(status);
    return idx >= 0 ? idx : 0;
  };

  return (
    <div className="dashboard-page user-portal">
      <div className="dashboard-container">
        {/* Top Bar */}
        <div className="dashboard-topbar">
          <div>
            <div className="dashboard-role-badge client">
              <User size={14} /> Client Portal
            </div>
            <h1 className="dashboard-page-title">Welcome back, {user?.name || 'Client'}!</h1>
            <p className="dashboard-subtitle">Track your website development progress and invoices in real time.</p>
          </div>
          <div className="dashboard-actions-row">
            <button onClick={fetchUserData} className="btn-refresh-data" title="Refresh">
              <RefreshCw size={15} />
              <span>Refresh</span>
            </button>
            <button onClick={onOpenRequirement} className="btn-purple-pill">
              <Sparkles size={15} /> New Project Requirement
            </button>
            <button onClick={onBackToHome} className="btn-outline-pill">
              Back to Home
            </button>
          </div>
        </div>

        {/* Requirements List or Empty State */}
        {requirements.length === 0 ? (
          <div className="client-empty-state">
            <div className="empty-state-art">
              <Sparkles size={48} color="#9d4edd" />
            </div>
            <h3>No Website Projects Submitted Yet</h3>
            <p>Ready to build a high-converting website for your local business? Choose a package and submit your requirements now.</p>
            <button onClick={onOpenRequirement} className="btn-purple-pill">
              Submit Website Requirement & Fee
            </button>
          </div>
        ) : (
          <div className="user-dashboard-grid">
            {/* Left: Requirements List */}
            <div className="user-projects-sidebar">
              <h3 className="sidebar-section-title">Your Website Projects</h3>
              <div className="user-req-cards-list">
                {requirements.map((req) => {
                  const id = req.id || req._id;
                  const isSelected = selectedReq && (selectedReq.id === id || selectedReq._id === id);
                  const isPaid = req.payment_status === 'PAID';
                  return (
                    <div 
                      key={id}
                      className={`user-req-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => setSelectedReq(req)}
                    >
                      <div className="req-card-top">
                        <span className="req-id-tag">{id}</span>
                        <span className={`payment-badge ${isPaid ? 'paid' : 'pending'}`}>
                          {isPaid ? 'Deposit Paid' : 'Deposit Pending'}
                        </span>
                      </div>
                      <h4 className="req-card-biz-name">{req.business_name}</h4>
                      <p className="req-card-pkg-name">{req.package_title}</p>
                      <div className="req-card-bottom">
                        <span className="req-status-text">{req.status || 'Requirements Submitted'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected Project Tracker & Details */}
            {selectedReq && (
              <div className="user-project-main-pane">
                <div className="project-detail-hero-box">
                  <div className="hero-box-header">
                    <div>
                      <span className="detail-ref-id">{selectedReq.id || selectedReq._id}</span>
                      <h2 className="detail-business-name">{selectedReq.business_name}</h2>
                      <div className="detail-meta-row">
                        <span><MapPin size={13} /> {selectedReq.locality}</span>
                        <span>•</span>
                        <span>{selectedReq.package_title}</span>
                      </div>
                    </div>

                    <div className="hero-box-fee-col">
                      <span className="fee-label">Total Investment:</span>
                      <span className="fee-value">₹{(selectedReq.total_amount || 0).toLocaleString('en-IN')}</span>
                      
                      {selectedReq.payment_status !== 'PAID' ? (
                        <button 
                          onClick={() => onPayDeposit({
                            requirement_id: selectedReq.id || selectedReq._id,
                            business_name: selectedReq.business_name,
                            package_title: selectedReq.package_title,
                            total_amount: selectedReq.total_amount,
                            deposit_amount: selectedReq.deposit_amount,
                            phone: selectedReq.phone,
                            email: selectedReq.user_email
                          })}
                          className="btn-pay-deposit-now"
                        >
                          <CreditCard size={15} /> Pay Upfront Deposit (₹{(selectedReq.deposit_amount || 0).toLocaleString('en-IN')})
                        </button>
                      ) : (
                        <div className="deposit-verified-pill">
                          <CheckCircle2 size={14} color="#00f5d4" />
                          <span>Deposit Verified & Active</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Visual Step Timeline */}
                  <div className="project-timeline-visual">
                    <h4 className="timeline-title">Live Development Milestone Tracker</h4>
                    <div className="milestones-steps-row">
                      {progressStages.map((stage, sIdx) => {
                        const currentStageIdx = getStageIndex(selectedReq.status);
                        const isDone = sIdx <= currentStageIdx;
                        const isCurrent = sIdx === currentStageIdx;
                        return (
                          <div 
                            key={stage} 
                            className={`milestone-step-item ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
                          >
                            <div className="milestone-icon-bubble">
                              {isDone ? <CheckCircle2 size={16} /> : <span>{sIdx + 1}</span>}
                            </div>
                            <span className="milestone-label">{stage}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Specifications and Notes */}
                  <div className="project-specs-breakdown">
                    <div className="specs-col">
                      <h5>Website Features Selected:</h5>
                      <div className="tags-flex">
                        {(selectedReq.features || []).map((f, i) => (
                          <span key={i} className="detail-tag-pill">{f}</span>
                        ))}
                      </div>
                    </div>

                    <div className="specs-col">
                      <h5>Custom Requirement Brief:</h5>
                      <p className="brief-quote">"{selectedReq.description || 'Standard package layout configured.'}"</p>
                    </div>
                  </div>

                  {/* Payment Invoices for this project */}
                  <div className="project-invoices-section">
                    <h4 className="invoices-title">Payment Receipts & Milestone Invoices</h4>
                    {payments.filter(p => p.requirement_id === (selectedReq.id || selectedReq._id)).length === 0 ? (
                      <p className="no-invoices-note">No payment receipts generated for this requirement yet.</p>
                    ) : (
                      payments.filter(p => p.requirement_id === (selectedReq.id || selectedReq._id)).map((p) => (
                        <div key={p.id || p._id} className="invoice-receipt-card">
                          <div>
                            <span className="receipt-number">{p.id || p._id}</span>
                            <span className="receipt-method">• Paid via {p.payment_method}</span>
                          </div>
                          <div className="invoice-right-col">
                            <span className="receipt-price">₹{(p.amount || 0).toLocaleString('en-IN')}</span>
                            <button onClick={() => window.print()} className="btn-print-mini" title="Print">
                              <Printer size={13} /> Print
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

