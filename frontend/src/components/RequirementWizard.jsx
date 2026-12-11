import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Check, ArrowRight, ArrowLeft, ShieldCheck, 
  MapPin, Phone, Mail, Building, Globe, Layers, 
  HelpCircle, CreditCard, Clock, FileText, CheckCircle2 
} from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function RequirementWizard({ 
  initialPackage, 
  onClose, 
  onProceedToPayment 
}) {
  const { user } = useAuth();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [selectedPkgId, setSelectedPkgId] = useState(initialPackage?.id || 'pkg-growth');
  const [selectedPkgTitle, setSelectedPkgTitle] = useState(initialPackage?.title || 'Growth Business Pro');
  const [basePrice, setBasePrice] = useState(initialPackage?.price || 14999);

  // Step 2: Business & Locality Details
  const [businessName, setBusinessName] = useState('');
  const [locality, setLocality] = useState(user?.locality || '');
  const [industry, setIndustry] = useState('Food & Dining');
  const [contactName, setContactName] = useState(user?.name || '');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [contactEmail, setContactEmail] = useState(user?.email || '');

  // Step 3: Scope & Features
  const [pagesCount, setPagesCount] = useState('3-5 Pages');
  const [selectedFeatures, setSelectedFeatures] = useState([
    'WhatsApp Direct Chat',
    'Google Maps Locality Embed',
    'Responsive Mobile Layout',
    'Contact & Lead Form'
  ]);
  const [targetDeadline, setTargetDeadline] = useState('Standard (7-10 Days)');
  const [description, setDescription] = useState('');
  const [referenceUrls, setReferenceUrls] = useState('');

  const packageOptions = [
    { id: 'pkg-starter', title: 'Starter Business Website', price: 6999, deposit: 2099, desc: '1-4 Pages, Fast Mobile Web, WhatsApp, Google Maps' },
    { id: 'pkg-growth', title: 'Growth Web & Booking Portal', price: 14999, deposit: 4499, desc: 'Up to 8 Pages, Bookings, Local SEO, Admin CMS' },
    { id: 'pkg-ecommerce', title: 'E-Commerce & Online Web Store', price: 24999, deposit: 7499, desc: 'Product Catalog, Online Payments, WhatsApp Orders, Inventory' },
    { id: 'pkg-enterprise', title: 'Custom Web Application & Portal', price: 39999, deposit: 11999, desc: 'Full-Stack React/Next Web App, User Accounts, Role Permissions' }
  ];

  const availableFeatures = [
    { name: '100% Mobile & Tablet Responsive Layout', category: 'Core', cost: 0 },
    { name: 'Online UPI & Card Payment Gateway (Razorpay)', category: 'Payments', cost: 2000 },
    { name: 'Online Booking & Appointment Engine', category: 'Portals', cost: 1500 },
    { name: 'WhatsApp Direct Chat & Order Alerts', category: 'Engagement', cost: 0 },
    { name: 'Admin Content & Management Dashboard', category: 'Management', cost: 2500 },
    { name: 'Google Maps & Local SEO Setup', category: 'SEO', cost: 1000 },
    { name: 'Customer Review & Rating Slider', category: 'Social Proof', cost: 500 },
    { name: 'Interactive Pricing / Service Calculator', category: 'Interactive', cost: 1500 },
    { name: 'Cloud Web Hosting & Domain SSL Setup', category: 'Hosting', cost: 0 }
  ];

  useEffect(() => {
    if (initialPackage) {
      setSelectedPkgId(initialPackage.id || initialPackage._id);
      setSelectedPkgTitle(initialPackage.title);
      setBasePrice(initialPackage.price);
    }
  }, [initialPackage]);

  const handlePackageSelect = (pkg) => {
    setSelectedPkgId(pkg.id);
    setSelectedPkgTitle(pkg.title);
    setBasePrice(pkg.price);
  };

  const toggleFeature = (featName) => {
    if (selectedFeatures.includes(featName)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== featName));
    } else {
      setSelectedFeatures([...selectedFeatures, featName]);
    }
  };

  // Calculate pricing
  const totalAmount = basePrice;
  const depositAmount = Math.round(totalAmount * 0.30);

  const handleNext = () => {
    setErrorMsg('');
    if (step === 2) {
      if (!businessName.trim()) {
        setErrorMsg('Please enter your business or project name.');
        return;
      }
      if (!locality.trim()) {
        setErrorMsg('Please enter your locality/area (e.g. Main Market, Sector 12, Indiranagar).');
        return;
      }
      if (!contactPhone.trim()) {
        setErrorMsg('Please enter your contact phone or WhatsApp number.');
        return;
      }
    }
    setStep(s => s + 1);
  };

  const handleSubmitRequirement = async () => {
    setErrorMsg('');
    setLoading(true);

    const payload = {
      business_name: businessName,
      locality: locality,
      industry: industry,
      contact_name: contactName,
      phone: contactPhone,
      email: contactEmail,
      package_id: selectedPkgId,
      package_title: selectedPkgTitle,
      pages_count: pagesCount,
      features: selectedFeatures,
      description: description,
      reference_urls: referenceUrls,
      target_deadline: targetDeadline,
      total_amount: totalAmount,
      deposit_amount: depositAmount
    };

    try {
      const res = await apiClient.submitRequirement(payload);
      if (res.requirement_id) {
        // Proceed to payment modal with requirement details
        onProceedToPayment({
          requirement_id: res.requirement_id,
          business_name: businessName,
          package_title: selectedPkgTitle,
          total_amount: totalAmount,
          deposit_amount: depositAmount,
          phone: contactPhone,
          email: contactEmail
        });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit requirement. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="requirement-wizard-overlay" onClick={onClose}>
      <div className="requirement-wizard-card" onClick={(e) => e.stopPropagation()}>
        {/* Wizard Header */}
        <div className="wizard-header">
          <div className="wizard-header-title">
            <span className="wizard-badge">
              <Sparkles size={13} /> Locality Project Onboarding
            </span>
            <h2>Submit Website Requirement & Upfront Fee</h2>
          </div>
          <button onClick={onClose} className="wizard-close-btn">✕</button>
        </div>

        {/* Wizard Steps Stepper */}
        <div className="wizard-stepper">
          <div className={`step-item ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <span className="step-number">{step > 1 ? <Check size={14} /> : '1'}</span>
            <span className="step-label">Package</span>
          </div>
          <div className="step-line" />

          <div className={`step-item ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <span className="step-number">{step > 2 ? <Check size={14} /> : '2'}</span>
            <span className="step-label">Business Info</span>
          </div>
          <div className="step-line" />

          <div className={`step-item ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
            <span className="step-number">{step > 3 ? <Check size={14} /> : '3'}</span>
            <span className="step-label">Specifications</span>
          </div>
          <div className="step-line" />

          <div className={`step-item ${step >= 4 ? 'active' : ''}`}>
            <span className="step-number">4</span>
            <span className="step-label">Fee & Review</span>
          </div>
        </div>

        {errorMsg && (
          <div className="wizard-alert-error">
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Wizard Step Content */}
        <div className="wizard-body">
          {/* STEP 1: PACKAGE SELECTION */}
          {step === 1 && (
            <div className="wizard-step-pane">
              <h3 className="pane-heading">Choose Your Website Package</h3>
              <p className="pane-subheading">Select one of our high-performance packages or customize your build.</p>

              <div className="wizard-packages-selection">
                {packageOptions.map((pkg) => {
                  const isSelected = selectedPkgId === pkg.id;
                  return (
                    <div 
                      key={pkg.id} 
                      className={`wizard-package-box ${isSelected ? 'selected' : ''}`}
                      onClick={() => handlePackageSelect(pkg)}
                    >
                      <div className="box-radio">
                        <span className={`radio-circle ${isSelected ? 'checked' : ''}`} />
                      </div>
                      <div className="box-details">
                        <div className="box-title-row">
                          <h4 className="pkg-name">{pkg.title}</h4>
                          <span className="pkg-price">₹{pkg.price.toLocaleString('en-IN')}</span>
                        </div>
                        <p className="pkg-summary">{pkg.desc}</p>
                        <span className="deposit-tag">Deposit to start: ₹{pkg.deposit.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: BUSINESS & LOCALITY DETAILS */}
          {step === 2 && (
            <div className="wizard-step-pane">
              <h3 className="pane-heading">Business & Locality Details</h3>
              <p className="pane-subheading">Tell us where your business is located and how customers recognize you.</p>

              <div className="wizard-form-grid">
                <div className="form-group full-width">
                  <label>Business / Brand Name *</label>
                  <div className="input-with-icon">
                    <Building size={16} />
                    <input 
                      type="text" 
                      placeholder="e.g. Royal Sweets & Bakery, Dr. Mehta Dental Clinic" 
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Locality / Area / City *</label>
                  <div className="input-with-icon">
                    <MapPin size={16} />
                    <input 
                      type="text" 
                      placeholder="e.g. Main Market, Indiranagar, Sector 14" 
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Industry / Category</label>
                  <select 
                    value={industry} 
                    onChange={(e) => setIndustry(e.target.value)}
                    className="select-input"
                  >
                    <option value="Food & Dining">Food, Dining & Cafe</option>
                    <option value="Retail & Boutique">Retail, Apparel & Grocery</option>
                    <option value="Health & Clinic">Healthcare, Clinic & Pharmacy</option>
                    <option value="Professional Services">Legal, Accounting & Consulting</option>
                    <option value="Home Services & Contractors">Contractors, Interior & Maintenance</option>
                    <option value="Fitness & Salon">Gym, Spa & Wellness</option>
                    <option value="Education & Coaching">Tuition, Coaching & School</option>
                    <option value="Tech & Startup">Tech, SaaS & Startup</option>
                    <option value="Other">Other Local Business</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Contact Person Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>WhatsApp / Phone Number *</label>
                  <div className="input-with-icon">
                    <Phone size={16} />
                    <input 
                      type="tel" 
                      placeholder="e.g. +91 9052743029" 
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label>Email Address (For Invoices & Updates)</label>
                  <div className="input-with-icon">
                    <Mail size={16} />
                    <input 
                      type="email" 
                      placeholder="you@yourbusiness.com" 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SCOPE & FEATURES */}
          {step === 3 && (
            <div className="wizard-step-pane">
              <h3 className="pane-heading">Features & Project Specifications</h3>
              <p className="pane-subheading">Select what functionalities your website requires to succeed.</p>

              <div className="form-group">
                <label>Expected Website Pages</label>
                <div className="pill-selector">
                  {['1 Page (Single Landing)', '2-4 Pages (Standard)', '5-8 Pages (Multi-page)', '8+ Pages (Portal / E-Comm)'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`pill-choice-btn ${pagesCount === p ? 'selected' : ''}`}
                      onClick={() => setPagesCount(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="features-checklist-block">
                <label>Key Features & Capabilities Included:</label>
                <div className="features-checkbox-grid">
                  {availableFeatures.map((feat) => {
                    const isChecked = selectedFeatures.includes(feat.name);
                    return (
                      <div 
                        key={feat.name} 
                        className={`feature-checkbox-card ${isChecked ? 'checked' : ''}`}
                        onClick={() => toggleFeature(feat.name)}
                      >
                        <div className={`checkbox-custom ${isChecked ? 'checked' : ''}`}>
                          {isChecked && <Check size={12} color="#ffffff" />}
                        </div>
                        <div className="feature-text-block">
                          <span className="feat-title">{feat.name}</span>
                          <span className="feat-cat">{feat.category}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="form-group" style={{ marginTop: '16px' }}>
                <label>Turnaround & Timeline Expectation</label>
                <select 
                  value={targetDeadline} 
                  onChange={(e) => setTargetDeadline(e.target.value)}
                  className="select-input"
                >
                  <option value="Express (3-5 Days)">⚡ Express Delivery (3-5 Days)</option>
                  <option value="Standard (7-10 Days)">Standard Launch (7-10 Days)</option>
                  <option value="Flexible (2-3 Weeks)">Flexible Schedule (2-3 Weeks)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Detailed Website Requirements / Notes</label>
                <textarea 
                  rows={3}
                  placeholder="Describe your design preference (e.g. dark modern neon theme like Twelve pt, clean minimalist, specific sections needed, products to display, etc.)..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="textarea-input"
                />
              </div>

              <div className="form-group">
                <label>Reference Websites (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. https://competitor.com, https://coolsite.io"
                  value={referenceUrls}
                  onChange={(e) => setReferenceUrls(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* STEP 4: FEE PAYMENT & REVIEW */}
          {step === 4 && (
            <div className="wizard-step-pane">
              <h3 className="pane-heading">Review Order & Fee Payment</h3>
              <p className="pane-subheading">Review your customized quote and proceed with the initial milestone deposit.</p>

              <div className="fee-review-card">
                <div className="review-header">
                  <div>
                    <h4>{businessName}</h4>
                    <span className="locality-tag"><MapPin size={12} /> {locality}</span>
                  </div>
                  <span className="package-pill-tag">{selectedPkgTitle}</span>
                </div>

                <div className="review-divider" />

                <div className="review-specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">Selected Pages:</span>
                    <span className="spec-val">{pagesCount}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Timeline:</span>
                    <span className="spec-val">{targetDeadline}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">WhatsApp Contact:</span>
                    <span className="spec-val">{contactPhone}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Features Count:</span>
                    <span className="spec-val">{selectedFeatures.length} Key Features</span>
                  </div>
                </div>

                <div className="features-preview-chips">
                  {selectedFeatures.slice(0, 5).map((f, i) => (
                    <span key={i} className="mini-chip">{f}</span>
                  ))}
                  {selectedFeatures.length > 5 && (
                    <span className="mini-chip">+{selectedFeatures.length - 5} more</span>
                  )}
                </div>

                <div className="fee-calculation-box">
                  <div className="calc-row">
                    <span>Total Package Investment:</span>
                    <span className="calc-val">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="calc-row highlight">
                    <div className="deposit-label-wrap">
                      <ShieldCheck size={16} color="#00f5d4" />
                      <div>
                        <strong>Upfront Deposit Required (30%):</strong>
                        <p className="subtext">Initial milestone to kick off wireframing & development</p>
                      </div>
                    </div>
                    <span className="calc-val deposit-price">₹{depositAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="calc-row small">
                    <span>Remaining Balance upon final review & launch:</span>
                    <span>₹{(totalAmount - depositAmount).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="escrow-assurance-note">
                  <CheckCircle2 size={16} color="#00f5d4" />
                  <span>100% Locality Satisfaction Guarantee. Upfront deposit backed by milestone delivery stages.</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="wizard-footer">
          {step > 1 ? (
            <button 
              type="button" 
              onClick={() => setStep(s => s - 1)} 
              className="btn-wizard-back"
            >
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button 
              type="button" 
              onClick={handleNext} 
              className="btn-wizard-next"
            >
              <span>Continue</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button 
              type="button" 
              onClick={handleSubmitRequirement} 
              disabled={loading}
              className="btn-wizard-pay"
            >
              <CreditCard size={18} />
              <span>{loading ? 'Submitting...' : `Submit & Pay Deposit (₹${depositAmount.toLocaleString('en-IN')})`}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

