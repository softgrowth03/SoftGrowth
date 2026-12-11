import React, { useState } from 'react';
import { 
  Calculator, Sparkles, Check, ArrowRight, ShieldCheck, 
  Smartphone, Globe, Layers, Bell, CreditCard, Calendar, MessageCircle, Cloud 
} from 'lucide-react';

export default function InteractiveEstimator({ onBookSetup }) {
  const [projectType, setProjectType] = useState('mobile'); // 'website' | 'mobile' | 'combo'
  const [screenCount, setScreenCount] = useState(6);
  const [selectedFeatures, setSelectedFeatures] = useState([
    'push', 'payments', 'whatsapp'
  ]);

  const featureOptions = [
    { id: 'push', label: 'Push Notification Engine', cost: 1500, icon: <Bell size={15} /> },
    { id: 'payments', label: 'In-App UPI & Card Checkout', cost: 2500, icon: <CreditCard size={15} /> },
    { id: 'store', label: 'App Store & Play Store Launch', cost: 3000, icon: <Smartphone size={15} /> },
    { id: 'booking', label: 'Appointment / Table Booking', cost: 2000, icon: <Calendar size={15} /> },
    { id: 'whatsapp', label: 'WhatsApp Instant Order Alerts', cost: 1000, icon: <MessageCircle size={15} /> },
    { id: 'offline', label: 'Offline Sync & Cloud Cache', cost: 2000, icon: <Cloud size={15} /> }
  ];

  const toggleFeature = (id) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  // Base calculation by project type
  const basePrices = {
    website: 6999,
    mobile: 24999,
    combo: 36999
  };

  const perScreenMultiplier = {
    website: 700,
    mobile: 1200,
    combo: 1500
  };

  const baseCost = basePrices[projectType] + (screenCount - 1) * perScreenMultiplier[projectType];
  const addonsCost = selectedFeatures.reduce((acc, featId) => {
    const item = featureOptions.find(f => f.id === featId);
    return acc + (item ? item.cost : 0);
  }, 0);

  const totalPrice = baseCost + addonsCost;
  const depositPrice = Math.round(totalPrice * 0.30);

  const projectTypeLabels = {
    website: 'Custom Responsive Website',
    mobile: 'iOS & Android Mobile App',
    combo: 'Unified Mobile App + Website Suite'
  };

  const handleBookCustom = () => {
    const featureLabels = selectedFeatures.map(id => {
      const item = featureOptions.find(f => f.id === id);
      return item ? item.label : id;
    });

    onBookSetup({
      id: 'pkg-custom-estimator',
      title: `${projectTypeLabels[projectType]} (${screenCount} Screens/Pages)`,
      price: totalPrice,
      deposit_amount: depositPrice,
      pages_count: `${screenCount} Screens / Pages`,
      features: featureLabels
    });
  };

  return (
    <section className="editorial-estimator-section">
      <div className="section-container">
        <div className="editorial-estimator-card">
          {/* Header */}
          <div className="editorial-estimator-header">
            <span className="editorial-badge-pill purple">
              <Calculator size={13} />
              <span>Interactive App & Web Estimator</span>
            </span>
            <h2 className="editorial-section-title">
              Estimate Your Mobile App or Website
            </h2>
            <p className="editorial-section-subtitle">
              Select what you want to build, choose screen counts and core features to see transparent pricing with 30% milestone deposit protection.
            </p>
          </div>

          <div className="estimator-grid">
            {/* Left Controls */}
            <div className="estimator-controls-pane">
              {/* Product Type Selector */}
              <div className="estimator-type-group" style={{ marginBottom: '24px' }}>
                <span className="addons-title">What do you want to build?</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { id: 'website', label: 'Website Only', icon: <Globe size={16} /> },
                    { id: 'mobile', label: 'Mobile App', icon: <Smartphone size={16} /> },
                    { id: 'combo', label: 'App + Web Suite', icon: <Layers size={16} /> }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setProjectType(t.id)}
                      className={`addon-chip-btn ${projectType === t.id ? 'selected' : ''}`}
                      style={{ justifyContent: 'center', textAlign: 'center', flexDirection: 'column', padding: '12px 8px' }}
                    >
                      <span className="addon-icon" style={{ marginBottom: '4px' }}>{t.icon}</span>
                      <strong style={{ fontSize: '12px' }}>{t.label}</strong>
                    </button>
                  ))}
                </div>
              </div>

              {/* Screens / Pages Slider */}
              <div className="estimator-slider-group">
                <div className="slider-label-row">
                  <span className="slider-label">Number of Screens / Pages:</span>
                  <span className="slider-value-badge">{screenCount} {screenCount === 1 ? 'Screen' : 'Screens'}</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="14" 
                  value={screenCount} 
                  onChange={(e) => setScreenCount(parseInt(e.target.value))}
                  className="interactive-range-slider"
                />
                <div className="slider-ticks">
                  <span>1 (MVP Launch)</span>
                  <span>6 (Standard Store/App)</span>
                  <span>14 (Full Platform)</span>
                </div>
              </div>

              {/* Addons Checklist Toggles */}
              <div className="estimator-addons-group">
                <span className="addons-title">Select App & Web Capabilities:</span>
                <div className="addons-chips-grid">
                  {featureOptions.map((feat) => {
                    const isSelected = selectedFeatures.includes(feat.id);
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => toggleFeature(feat.id)}
                        className={`addon-chip-btn ${isSelected ? 'selected' : ''}`}
                      >
                        <span className="addon-icon">{feat.icon}</span>
                        <span className="addon-name">{feat.label}</span>
                        <span className="addon-price">
                          {feat.cost === 0 ? 'Included' : `+₹${feat.cost}`}
                        </span>
                        {isSelected && <Check size={14} className="addon-check" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Calculator Display */}
            <div className="estimator-display-pane">
              <div className="display-card-inner">
                <div className="display-top">
                  <span className="display-scope-tag">Configured Architecture</span>
                  <h4>{projectTypeLabels[projectType]}</h4>
                  <p>{screenCount} Custom Screens • {selectedFeatures.length} Key Integrations</p>
                </div>

                <div className="display-price-block">
                  <span className="price-lead-label">Estimated Total Investment:</span>
                  <div className="live-price-amount">
                    <span className="symbol">₹</span>
                    <span className="digits">{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <span className="price-sub-note">One-time transparent fee with full source code ownership</span>
                </div>

                <div className="display-deposit-card">
                  <div className="deposit-split">
                    <div className="deposit-info">
                      <ShieldCheck size={18} color="#ffe14d" />
                      <div>
                        <strong>Upfront Deposit (30%):</strong>
                        <span>Milestone Escrow to Begin</span>
                      </div>
                    </div>
                    <span className="deposit-price-val">₹{depositPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="display-guarantee-note">
                  <Sparkles size={14} color="#ffe14d" />
                  <span>Includes App Store Submission, Cloud Setup & 6 Months Care</span>
                </div>

                <button onClick={handleBookCustom} className="btn-book-estimated-setup">
                  <span>Start This App / Website Project</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
