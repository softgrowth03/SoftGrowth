import React, { useState, useEffect } from 'react';
import { 
  Check, Zap, Sparkles, Clock, ArrowRight, ShieldCheck, 
  MessageCircle, X, ExternalLink 
} from 'lucide-react';
import { apiClient } from '../api/client';

export default function Packages({ onSelectPackage }) {
  const GOWTHAM_PHONE = '919052743029';
  const SANKAR_PHONE = '919398965591';

  const [whatsAppModalPkg, setWhatsAppModalPkg] = useState(null);
  const defaultPackages = [
    {
      _id: 'pkg-starter',
      title: 'Starter Business Website',
      badge: 'Essential Web Presence',
      price: 6999,
      deposit_amount: 2099,
      delivery_days: '4-5 Days',
      popular: false,
      description: 'High-converting, mobile-responsive website designed to showcase your services, capture leads, and establish local authority.',
      features: [
        '1 to 4 Handcrafted Responsive Pages',
        '100% Mobile & Tablet Responsive UI',
        'Direct WhatsApp Click-to-Chat & Call Button',
        'Google Maps Locality Embed & Basic SEO',
        'Contact & Enquiry Form with Email Alerts',
        'Free 1 Year SSL Certificate & Domain Setup',
        'Blazing Fast <1s Page Load Speed'
      ]
    },
    {
      _id: 'pkg-growth',
      title: 'Growth Web & Booking Portal',
      badge: 'Most Popular for Clinics & Services',
      price: 14999,
      deposit_amount: 4499,
      delivery_days: '7-10 Days',
      popular: true,
      description: 'Feature-rich custom website with automated appointment scheduling, client booking engine, and local SEO dominance.',
      features: [
        'Up to 8 Custom Designed Pages',
        'Automated Appointment / Table Booking Engine',
        'Dynamic Portfolio & Gallery Showcase',
        'Google Business Profile & Local Map Pack SEO',
        'Client Review Sliders & Social Media Feeds',
        'Lightning Fast 99+ PageSpeed Optimization',
        'Admin Content Dashboard Access',
        '3 Months Free Maintenance & Updates'
      ]
    },
    {
      _id: 'pkg-ecommerce',
      title: 'E-Commerce & Online Web Store',
      badge: 'Full Digital Storefront',
      price: 24999,
      deposit_amount: 7499,
      delivery_days: '10-14 Days',
      popular: false,
      description: 'Complete e-commerce store with product catalog, cart checkout, UPI/Card payment gateway, and WhatsApp order alerts.',
      features: [
        'Full Product Catalog & Category Management',
        'Integrated Razorpay / UPI / Card Payments',
        'Instant WhatsApp & Email Order Alerts',
        'Customer Login & Order Tracking Dashboard',
        'Discount Codes & Promotional Banners',
        'Inventory Management & Stock Tracking',
        'Complete Source Code Handover',
        '6 Months Technical Support'
      ]
    },
    {
      _id: 'pkg-enterprise',
      title: 'Custom Web Application & Portal',
      badge: 'Scalable Web Architecture',
      price: 39999,
      deposit_amount: 11999,
      delivery_days: '14-18 Days',
      popular: false,
      description: 'Enterprise-grade custom web application, multi-tier client portal, SaaS dashboard, or complex operational web system.',
      features: [
        'Custom Full-Stack Web App (React / Next / Node)',
        'Role-Based User Authentication & Permissions',
        'Custom Database Architecture & Secure APIs',
        'Real-Time Dashboard & Reporting Tools',
        'SMS & WhatsApp Automated Notifications',
        'Automated Daily Cloud Backups & SSL',
        'Complete Source Code & Intellectual Property',
        '1-Year Dedicated Maintenance & Server Care'
      ]
    }
  ];

  const [packages, setPackages] = useState(defaultPackages);
  const [loading, setLoading] = useState(true);

  const getWhatsAppUrl = (number, founderName, pkg) => {
    const pkgTitle = pkg?.title || 'Custom Website';
    const priceStr = pkg?.price ? ` (₹${pkg.price.toLocaleString('en-IN')})` : '';
    const text = `Hi ${founderName}, I would like to submit my website requirement for the *${pkgTitle}* package${priceStr} with Soft-Growth.`;
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  };

  useEffect(() => {
    apiClient.getPackages()
      .then((res) => {
        if (res.packages && res.packages.length > 0) {
          setPackages(res.packages);
        }
      })
      .catch((err) => {
        console.warn('Using default package list due to fetch error:', err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="packages" className="editorial-packages-section">
      <div id="offers" style={{ position: 'relative', top: '-70px', visibility: 'hidden' }}></div>
      <div className="section-container">
        {/* Section Header */}
        <div className="editorial-section-header-center">
          <span className="editorial-badge-pill purple">PACKAGES & PRICING</span>
          <h2 className="editorial-section-title">
            Tailored Packages for Modern Websites
          </h2>
          <p className="editorial-section-subtitle">
            Zero hidden costs. Built specifically to deliver world-class business websites, e-commerce stores, and web portals with 30% upfront milestone security.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="editorial-packages-grid">
          {packages.map((pkg) => {
            const isPopular = pkg.popular;
            return (
              <div 
                key={pkg.id || pkg._id} 
                className={`editorial-package-card ${isPopular ? 'popular-card' : ''}`}
              >
                {isPopular && (
                  <div className="editorial-popular-ribbon">
                    <Sparkles size={13} />
                    <span>Most Popular Choice</span>
                  </div>
                )}

                <div className="pkg-card-header">
                  <span className="pkg-category-tag">{pkg.badge}</span>
                  <h3 className="pkg-card-title">{pkg.title}</h3>
                  <p className="pkg-card-desc">{pkg.description}</p>
                </div>

                <div className="pkg-price-area">
                  <div className="pkg-price-val">
                    <span className="pkg-curr">₹</span>
                    <span className="pkg-num">{pkg.price.toLocaleString('en-IN')}</span>
                  </div>
                  <span className="pkg-investment-label">One-time transparent investment</span>
                  
                  <div className="pkg-deposit-badge">
                    <ShieldCheck size={14} color="#6e38f7" />
                    <span>Deposit: ₹{pkg.deposit_amount.toLocaleString('en-IN')} (30% to start)</span>
                  </div>
                </div>

                <div className="pkg-delivery-info">
                  <Clock size={15} color="#6e38f7" />
                  <span>Estimated Delivery: <strong>{pkg.delivery_days}</strong></span>
                </div>

                <div className="pkg-divider-line" />

                <ul className="pkg-features-ul">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="pkg-feat-li">
                      <div className="pkg-check-bullet">
                        <Check size={13} color="#ffffff" strokeWidth={3} />
                      </div>
                      <span className="pkg-feat-name">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pkg-action-container">
                  <button 
                    onClick={() => setWhatsAppModalPkg(pkg)} 
                    className={`btn-pkg-action ${isPopular ? 'popular-btn' : ''}`}
                    title="Select and submit your requirement on WhatsApp"
                  >
                    <MessageCircle size={15} color="#25D366" />
                    <span>Select & Submit Requirement</span>
                    <ArrowRight size={15} />
                  </button>

                  <div className="pkg-wa-quick-row">
                    <span className="pkg-wa-label">WhatsApp directly:</span>
                    <div className="pkg-wa-pills-group">
                      <a 
                        href={getWhatsAppUrl(GOWTHAM_PHONE, 'Gowtham', pkg)}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="pkg-wa-chip gowtham"
                        title="Chat with Gowtham on WhatsApp (+91 9052743029)"
                      >
                        <span>Gowtham</span>
                      </a>
                      <span className="pkg-wa-dot">•</span>
                      <a 
                        href={getWhatsAppUrl(SANKAR_PHONE, 'Sankar', pkg)}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="pkg-wa-chip sankar"
                        title="Chat with Sankar on WhatsApp (+91 9398965591)"
                      >
                        <span>Sankar</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Requirements Banner */}
        <div className="editorial-custom-banner">
          <div className="custom-banner-text">
            <h4>Need a Custom Web Platform or Enterprise Portal?</h4>
            <p>Tell us your exact feature specifications, third-party APIs, or bespoke workflows. We'll tailor a custom architecture plan & quote within 2 hours.</p>
          </div>
          <button 
            onClick={() => setWhatsAppModalPkg({ 
              id: 'pkg-custom', 
              title: 'Custom Website / Web Portal', 
              price: 29999, 
              deposit_amount: 8999,
              delivery_days: 'Custom Timeline',
              badge: 'Bespoke Architecture',
              description: 'Tailored enterprise website, client portal, or custom software application with custom integrations.'
            })}
            className="btn-yellow-pill"
          >
            <MessageCircle size={16} />
            <span>Submit Custom Requirement</span>
          </button>
        </div>
      </div>

      {/* Direct WhatsApp Requirement Submission Modal */}
      {whatsAppModalPkg && (
        <div className="wa-modal-backdrop" onClick={() => setWhatsAppModalPkg(null)}>
          <div className="wa-modal-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="wa-modal-close" 
              onClick={() => setWhatsAppModalPkg(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="wa-modal-header">
              <div className="wa-modal-icon-bubble">
                <MessageCircle size={24} color="#25D366" />
              </div>
              <div className="wa-modal-title-wrap">
                <span className="wa-modal-tag">DIRECT WHATSAPP SUBMISSION</span>
                <h3 className="wa-modal-title">Submit Requirement via WhatsApp</h3>
              </div>
            </div>

            <div className="wa-selected-pkg-banner">
              <div className="wa-pkg-info">
                <span className="wa-pkg-label">Selected Website Package</span>
                <h4 className="wa-pkg-name">{whatsAppModalPkg.title}</h4>
                <span className="wa-pkg-meta">
                  Est. Delivery: {whatsAppModalPkg.delivery_days || '4-10 Days'} • 30% Milestone Escrow
                </span>
              </div>
              <div className="wa-pkg-price">
                <span className="wa-curr">₹</span>
                <span className="wa-amount">{(whatsAppModalPkg.price || 0).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <p className="wa-modal-instruction">
              Redirect to WhatsApp to submit your website requirements, discuss features, and get an immediate quote from our founders:
            </p>

            <div className="wa-contacts-grid">
              {/* Gowtham */}
              <div className="wa-contact-card">
                <div className="wa-contact-header">
                  <div className="wa-contact-avatar gowtham">GD</div>
                  <div className="wa-contact-details">
                    <div className="wa-contact-name-row">
                      <span className="wa-contact-name">Gowtham Dasari</span>
                      <span className="wa-badge-pill tech">Tech Lead</span>
                    </div>
                    <span className="wa-contact-role">Full Stack Developer & Architect</span>
                    <span className="wa-contact-phone">+91 9052743029</span>
                  </div>
                </div>
                <a 
                  href={getWhatsAppUrl(GOWTHAM_PHONE, 'Gowtham', whatsAppModalPkg)}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-wa-direct gowtham-btn"
                >
                  <MessageCircle size={16} />
                  <span>Chat with Gowtham</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Sankar */}
              <div className="wa-contact-card">
                <div className="wa-contact-header">
                  <div className="wa-contact-avatar sankar">S</div>
                  <div className="wa-contact-details">
                    <div className="wa-contact-name-row">
                      <span className="wa-contact-name">Sankar</span>
                      <span className="wa-badge-pill ops">Operations</span>
                    </div>
                    <span className="wa-contact-role">Client & Operations Manager</span>
                    <span className="wa-contact-phone">+91 9398965591</span>
                  </div>
                </div>
                <a 
                  href={getWhatsAppUrl(SANKAR_PHONE, 'Sankar', whatsAppModalPkg)}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-wa-direct sankar-btn"
                >
                  <MessageCircle size={16} />
                  <span>Chat with Sankar</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="wa-modal-footer-note">
              <ShieldCheck size={14} color="#6e38f7" />
              <span>Direct WhatsApp chat with our founders • Zero spam, fast replies & transparent pricing</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
