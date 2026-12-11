import React, { useState, useEffect } from 'react';
import { 
  User, Globe, CheckCircle2, Clock, CreditCard, Sparkles, 
  MapPin, Phone, Mail, ExternalLink, ArrowRight, Printer, 
  ShieldCheck, RefreshCw, X, MessageSquare, Edit3, Check, ChevronRight 
} from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function ClientResourcesModal({ 
  initialTab = 'websites', 
  onClose, 
  onOpenRequirement, 
  onPayDeposit 
}) {
  const { user, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab); // 'websites' | 'profile' | 'invoices'
  
  // Profile edit state
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileLocality, setProfileLocality] = useState(user?.locality || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Requirements & Websites data
  const [projects, setProjects] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfilePhone(user.phone || '');
      setProfileLocality(user.locality || '');
    }
  }, [user]);

  const loadClientData = async () => {
    setLoading(true);
    try {
      // 1. Fetch from backend if available
      const [reqRes, payRes] = await Promise.all([
        apiClient.getRequirements().catch(() => ({ requirements: [] })),
        apiClient.getPayments().catch(() => ({ payments: [] }))
      ]);

      let userReqs = reqRes.requirements || [];
      let userPays = payRes.payments || [];

      // 2. Also load any locally submitted requirements
      const localReqs = JSON.parse(localStorage.getItem('sg_local_requirements') || '[]');
      const combinedReqs = [...localReqs, ...userReqs];

      // Deduplicate by ID
      const uniqueReqsMap = new Map();
      combinedReqs.forEach(r => {
        const id = r.id || r._id || r.requirement_id;
        if (id && !uniqueReqsMap.has(id)) {
          uniqueReqsMap.set(id, r);
        }
      });
      const allUniqueReqs = Array.from(uniqueReqsMap.values());

      // Filter out any legacy dummy requirements matching dummy IDs or dummy demo emails
      const filteredReqs = allUniqueReqs.filter(r => 
        r.id !== 'SG-WEB-8821' && 
        r._id !== 'REQ-2026-001' && 
        r.user_email !== 'client@demo.com'
      );

      setProjects(filteredReqs);
      setSelectedProject(filteredReqs.length > 0 ? filteredReqs[0] : null);

      const filteredPays = userPays.filter(p => 
        p.id !== 'PAY-MOCK-88219' && 
        p._id !== 'PAY-202610-D24844' && 
        p._id !== 'PAY-202611-57EE3D' && 
        p.payer_email !== 'client@demo.com'
      );
      setPayments(filteredPays);
    } catch (err) {
      console.error('Error loading client resources:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClientData();
  }, []);

  const progressStages = [
    'Requirements Submitted',
    'Deposit Paid — In Review',
    'Wireframing & UI Design',
    'In Development',
    'QA & Mobile Testing',
    'Launched & Live'
  ];

  const getStageIndex = (status) => {
    const idx = progressStages.indexOf(status);
    return idx >= 0 ? idx : 0;
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!user) return;

    const updatedUser = {
      ...user,
      name: profileName,
      phone: profilePhone,
      locality: profileLocality
    };

    // Save to localStorage
    localStorage.setItem('sg_auth_user', JSON.stringify(updatedUser));
    
    // Update local users store if present
    const localUsers = JSON.parse(localStorage.getItem('sg_local_users') || '[]');
    const userIdx = localUsers.findIndex(u => u.email === user.email);
    if (userIdx >= 0) {
      localUsers[userIdx] = { ...localUsers[userIdx], ...updatedUser };
      localStorage.setItem('sg_local_users', JSON.stringify(localUsers));
    }

    if (setUser) setUser(updatedUser);
    setEditingProfile(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="client-resources-modal-card" 
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Top Bar */}
        <div className="resources-modal-header">
          <div className="resources-user-summary">
            <div className="resources-avatar-bubble">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <div className="resources-title-row">
                <h3 className="resources-user-title">{user?.name || 'Client Account'}</h3>
                <span className="resources-verified-badge">
                  <ShieldCheck size={13} color="#ffe14d" /> Verified Client
                </span>
              </div>
              <p className="resources-user-email">{user?.email || 'client@softgrowth.com'}</p>
            </div>
          </div>

          <div className="resources-header-actions">
            <button 
              onClick={loadClientData} 
              className="resources-refresh-btn" 
              title="Refresh Data"
            >
              <RefreshCw size={14} />
            </button>
            <button onClick={onClose} className="modal-close-icon" aria-label="Close">
              ✕
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="resources-tabs-nav">
          <button 
            className={`resources-tab-btn ${activeTab === 'websites' ? 'active' : ''}`}
            onClick={() => setActiveTab('websites')}
          >
            <Globe size={15} />
            <span>My Websites ({projects.length})</span>
          </button>

          <button 
            className={`resources-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={15} />
            <span>My Profile</span>
          </button>

          <button 
            className={`resources-tab-btn ${activeTab === 'invoices' ? 'active' : ''}`}
            onClick={() => setActiveTab('invoices')}
          >
            <CreditCard size={15} />
            <span>Invoices & Milestone Receipts</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="resources-modal-body">
          {/* TAB 1: WEBSITES & PROJECTS */}
          {activeTab === 'websites' && (
            <div className="resources-websites-view">
              <div className="websites-view-top-bar">
                <div>
                  <h4 className="view-subheading">Your Website Projects & Deployments</h4>
                  <p className="view-subdesc">Track active development stages, live URLs, and milestone progress.</p>
                </div>
                <button 
                  onClick={() => {
                    onClose();
                    if (onOpenRequirement) onOpenRequirement();
                  }}
                  className="btn-add-website-pill"
                >
                  <Sparkles size={14} /> Start New Website Project
                </button>
              </div>

              {loading ? (
                <div className="resources-loading-pane">
                  <RefreshCw className="animate-spin" size={24} color="#ffe14d" />
                  <span>Loading website resources...</span>
                </div>
              ) : projects.length === 0 ? (
                <div className="resources-empty-pane">
                  <Globe size={40} color="#ffde59" />
                  <h4>No Websites Submitted Yet</h4>
                  <p>Ready to build a modern website for your business? Submit your requirements to get an interactive design prototype.</p>
                  <button 
                    onClick={() => {
                      onClose();
                      if (onOpenRequirement) onOpenRequirement();
                    }}
                    className="btn-yellow-pill"
                  >
                    Start a Website Project
                  </button>
                </div>
              ) : (
                <div className="resources-projects-layout">
                  {/* Left Column: Project Selector */}
                  <div className="resources-projects-list">
                    {projects.map((proj) => {
                      const id = proj.id || proj._id || proj.requirement_id;
                      const isSelected = selectedProject && (selectedProject.id === id || selectedProject._id === id);
                      const isPaid = proj.payment_status === 'PAID';

                      return (
                        <div 
                          key={id}
                          onClick={() => setSelectedProject(proj)}
                          className={`project-list-card ${isSelected ? 'active' : ''}`}
                        >
                          <div className="proj-card-header">
                            <span className="proj-id-badge">{id}</span>
                            <span className={`proj-status-badge ${isPaid ? 'paid' : 'pending'}`}>
                              {isPaid ? 'Deposit Paid' : 'Deposit Pending'}
                            </span>
                          </div>
                          <h5 className="proj-card-title">{proj.business_name}</h5>
                          <span className="proj-card-pkg">{proj.package_title}</span>
                          <div className="proj-card-footer">
                            <span className="proj-stage-name">{proj.status || 'Requirements Submitted'}</span>
                            <ChevronRight size={14} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Column: Selected Project Detail */}
                  {selectedProject && (
                    <div className="resources-project-detail-pane">
                      <div className="detail-header-card">
                        <div className="detail-header-left">
                          <span className="detail-tag">{selectedProject.package_title}</span>
                          <h3 className="detail-title">{selectedProject.business_name}</h3>
                          <div className="detail-sub-meta">
                            <span><MapPin size={13} /> {selectedProject.locality || 'Direct Client'}</span>
                            {selectedProject.live_url && (
                              <a 
                                href={selectedProject.live_url} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="live-preview-link"
                              >
                                <ExternalLink size={13} /> View Staging Demo
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="detail-investment-badge">
                          <span className="investment-label">Total Investment:</span>
                          <span className="investment-val">₹{(selectedProject.total_amount || 0).toLocaleString('en-IN')}</span>
                          
                          {selectedProject.payment_status !== 'PAID' ? (
                            <button 
                              onClick={() => {
                                onClose();
                                if (onPayDeposit) {
                                  onPayDeposit({
                                    requirement_id: selectedProject.id || selectedProject._id,
                                    business_name: selectedProject.business_name,
                                    package_title: selectedProject.package_title,
                                    total_amount: selectedProject.total_amount,
                                    deposit_amount: selectedProject.deposit_amount,
                                    phone: selectedProject.phone,
                                    email: selectedProject.user_email || user?.email
                                  });
                                }
                              }}
                              className="btn-deposit-action"
                            >
                              <CreditCard size={14} /> Pay Deposit (₹{(selectedProject.deposit_amount || 0).toLocaleString('en-IN')})
                            </button>
                          ) : (
                            <span className="deposit-settled-pill">
                              <CheckCircle2 size={13} color="#ffe14d" /> Deposit Settled (30%)
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Live Milestone Step Visualizer */}
                      <div className="milestones-tracker-box">
                        <h5 className="tracker-heading">Live Development Milestone Tracker</h5>
                        <div className="milestones-step-line">
                          {progressStages.map((stage, idx) => {
                            const curIdx = getStageIndex(selectedProject.status);
                            const isDone = idx <= curIdx;
                            const isCurrent = idx === curIdx;

                            return (
                              <div key={stage} className={`step-item ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}>
                                <div className="step-circle">
                                  {isDone ? <Check size={13} /> : idx + 1}
                                </div>
                                <span className="step-label">{stage}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Included Features */}
                      <div className="detail-specs-box">
                        <h5 className="specs-heading">Website Features & Deliverables:</h5>
                        <div className="specs-chips">
                          {(selectedProject.features || [
                            'Mobile & Tablet Responsive', 
                            'Instant WhatsApp Integration', 
                            'Fast PageSpeed Optimization', 
                            'SSL & Domain Configuration'
                          ]).map((f, i) => (
                            <span key={i} className="spec-chip">✓ {f}</span>
                          ))}
                        </div>
                      </div>

                      {/* Engineer WhatsApp Support direct pill */}
                      <div className="direct-support-banner">
                        <div>
                          <strong>Dedicated Website Engineers</strong>
                          <p>Need revisions or updates on this project? Message us directly:</p>
                        </div>
                        <div className="support-buttons-group">
                          <a 
                            href="https://wa.me/919052743029?text=Hello%20Gowtham,%20inquiry%20regarding%20my%20website" 
                            target="_blank" 
                            rel="noreferrer"
                            className="btn-whatsapp-pill"
                          >
                            <MessageSquare size={13} /> Gowtham (+91 9052743029)
                          </a>
                          <a 
                            href="https://wa.me/919398965591?text=Hello%20Sankar,%20inquiry%20regarding%20my%20website" 
                            target="_blank" 
                            rel="noreferrer"
                            className="btn-whatsapp-pill"
                          >
                            <MessageSquare size={13} /> Sankar (+91 9398965591)
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MY PROFILE */}
          {activeTab === 'profile' && (
            <div className="resources-profile-view">
              <div className="profile-view-header">
                <div>
                  <h4 className="view-subheading">Personal Information & Studio Credentials</h4>
                  <p className="view-subdesc">Manage your contact details for website project notifications and invoices.</p>
                </div>
                {!editingProfile && (
                  <button onClick={() => setEditingProfile(true)} className="btn-edit-profile">
                    <Edit3 size={14} /> Edit Profile
                  </button>
                )}
              </div>

              {saveSuccess && (
                <div className="profile-saved-alert">
                  <CheckCircle2 size={16} color="#ffe14d" />
                  <span>Profile updated successfully!</span>
                </div>
              )}

              {editingProfile ? (
                <form onSubmit={handleSaveProfile} className="profile-edit-form">
                  <div className="profile-fields-grid">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input 
                        type="text" 
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        required
                        className="profile-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email Address</label>
                      <input 
                        type="email" 
                        value={user?.email || ''}
                        disabled
                        className="profile-input disabled"
                        title="Email cannot be changed directly"
                      />
                    </div>

                    <div className="form-group">
                      <label>WhatsApp / Phone Number</label>
                      <input 
                        type="tel" 
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        placeholder="e.g. +91 9052743029"
                        className="profile-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>Locality / City</label>
                      <input 
                        type="text" 
                        value={profileLocality}
                        onChange={(e) => setProfileLocality(e.target.value)}
                        placeholder="e.g. Indiranagar, Bangalore"
                        className="profile-input"
                      />
                    </div>
                  </div>

                  <div className="profile-form-actions">
                    <button type="submit" className="btn-yellow-pill">
                      Save Profile Changes
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setEditingProfile(false)} 
                      className="btn-outline-pill-light"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-details-cards-grid">
                  <div className="profile-info-card">
                    <span className="info-card-label">FULL NAME</span>
                    <h5 className="info-card-value">{user?.name || 'Not provided'}</h5>
                  </div>

                  <div className="profile-info-card">
                    <span className="info-card-label">ACCOUNT EMAIL</span>
                    <h5 className="info-card-value">{user?.email || 'Not provided'}</h5>
                  </div>

                  <div className="profile-info-card">
                    <span className="info-card-label">WHATSAPP / PHONE</span>
                    <h5 className="info-card-value">{user?.phone || 'Not provided'}</h5>
                  </div>

                  <div className="profile-info-card">
                    <span className="info-card-label">LOCALITY / CITY</span>
                    <h5 className="info-card-value">{user?.locality || 'Not provided'}</h5>
                  </div>

                  <div className="profile-info-card">
                    <span className="info-card-label">ACCOUNT STATUS</span>
                    <h5 className="info-card-value highlight-yellow">Active Studio Client</h5>
                  </div>

                  <div className="profile-info-card">
                    <span className="info-card-label">ESCROW PROTECTION</span>
                    <h5 className="info-card-value">30% Milestone Guarded</h5>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: INVOICES & RECEIPTS */}
          {activeTab === 'invoices' && (
            <div className="resources-invoices-view">
              <div className="invoices-header-row">
                <div>
                  <h4 className="view-subheading">Payment Receipts & Milestone Invoices</h4>
                  <p className="view-subdesc">Transparent records of all upfront deposits and settlements.</p>
                </div>
                <button onClick={() => window.print()} className="btn-print-invoices">
                  <Printer size={14} /> Print Statement
                </button>
              </div>

              {payments.length === 0 ? (
                <div className="resources-empty-pane">
                  <CreditCard size={36} color="#ffe14d" />
                  <h4>No Invoices or Receipts Yet</h4>
                  <p>Invoices and milestone receipts will appear here automatically when you start a project or make a deposit payment.</p>
                </div>
              ) : (
                <div className="invoices-list-grid">
                  {payments.map((p) => (
                    <div key={p.id || p._id} className="receipt-mock-card">
                      <div className="receipt-mock-top">
                        <div>
                          <span className="receipt-code">{p.id || p._id}</span>
                          <h5>Website Milestone Payment</h5>
                        </div>
                        <span className="receipt-paid-badge">✓ Verified</span>
                      </div>
                      <div className="receipt-mock-body">
                        <span>Method: {p.payment_method || 'UPI / Card'}</span>
                        <span className="receipt-amount-txt">₹{(p.amount || 0).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="receipt-mock-foot">
                        <span>Status: Cleared & Active</span>
                        <button onClick={() => window.print()} className="btn-print-mini">
                          <Printer size={12} /> Print
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
