import React, { useState } from 'react';
import { 
  Laptop, Globe, ShoppingBag, Zap, ShieldCheck, 
  ArrowRight, Sparkles, CheckCircle2, ChevronRight, Compass, Layers 
} from 'lucide-react';

export default function Services({ onOpenRequirement, onStartWebsite }) {
  const [activeTab, setActiveTab] = useState('all');

  const services = [
    {
      id: 'custom-web',
      title: 'Custom Business Websites',
      category: 'business',
      tag: 'React & Next.js',
      desc: 'Bespoke, lightning-fast business websites crafted with clean modular code, SEO dominance, and maximum conversion UX.',
      features: ['99+ Google PageSpeed Score', '100% Mobile & tablet responsive', 'Clean modular architecture', 'Full source code ownership']
    },
    {
      id: 'portals',
      title: 'Business & Booking Portals',
      category: 'portals',
      tag: 'Custom Web Apps',
      desc: 'Custom appointment booking systems, client dashboards, and operational portals tailored for your daily workflow.',
      features: ['Automated appointment scheduling', 'Client & staff login dashboard', 'SMS & WhatsApp appointment reminders', 'Cloud database integration']
    },
    {
      id: 'ecommerce-web',
      title: 'E-Commerce Web Stores',
      category: 'ecommerce',
      tag: 'Online Store + UPI',
      desc: 'Sell products online with a sleek web store featuring instant UPI payments, cart checkout, and WhatsApp order alerts.',
      features: ['Integrated cart & instant checkout', 'Zero commission per order', 'Instant WhatsApp order alerts', 'Live inventory & coupon engine']
    },
    {
      id: 'saas-web',
      title: 'Custom Web Platforms & Dashboards',
      category: 'portals',
      tag: 'Full-Stack Web App',
      desc: 'Enterprise-grade web systems, multi-user platforms, internal business tools, and SaaS dashboards built for scale.',
      features: ['Role-based access & auth', 'REST/GraphQL API architecture', 'Automated cloud backups', 'Real-time data visualization']
    },
    {
      id: 'revamp',
      title: 'Website Redesign & Speed Overhaul',
      category: 'business',
      tag: 'Speed & UX Upgrade',
      desc: 'Transform outdated, sluggish WordPress or legacy websites into ultra-modern, high-converting React experiences.',
      features: ['3x faster load times', 'Modern editorial aesthetic', 'Zero downtime transition', 'SEO & mobile ranking boost']
    },
    {
      id: 'maintenance',
      title: 'Cloud Hosting & Website Care',
      category: 'support',
      tag: '24/7 Monitoring',
      desc: 'Worry-free web maintenance covering SSL certificates, high-speed cloud hosting, daily backups, and security patches.',
      features: ['99.9% uptime cloud web hosting', 'Free SSL & domain setup', 'Daily automated backups', 'Direct on-call developer support']
    }
  ];

  const filteredServices = activeTab === 'all' 
    ? services 
    : services.filter(s => s.category === activeTab);

  return (
    <section id="services" className="editorial-collaborate-section">
      <div className="section-container">

        {/* Section 2 Header focused on Modern Websites */}
        <div className="collaborate-header-block">
          <div className="collaborate-tag-pill">
            <Compass size={14} color="#121217" />
            <span>WHAT WE BUILD</span>
          </div>

          <div className="collaborate-title-row">
            <h2 className="collaborate-display-title">
              MODERN WEBSITES. <span className="pill-tag-inline purple">React & Next.js</span><br />
              WEB APPLICATIONS. <span className="pill-tag-inline yellow">Portals & Stores</span>
            </h2>

            <div className="collaborate-header-cta">
              <button 
                onClick={onStartWebsite || onOpenRequirement}
                className="btn-outline-dark-pill"
              >
                <span>Start a Website Project</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="collaborate-subtext-grid">
            <p className="subtext-p">
              We are a specialized software studio dedicated strictly to building top-tier modern websites and high-performance custom web applications. No bloated generic templates or slow page loads.
            </p>
            <p className="subtext-p">
              From high-converting business showcase sites and online booking portals, to full-featured e-commerce web stores with instant payment gateway integrations, we handle the entire lifecycle from UI/UX design to domain launch.
            </p>
          </div>
        </div>

        {/* Bento Grid Showcase */}
        <div className="collaborate-bento-grid">
          {/* Bento Card 1: E-Commerce Web Stores */}
          <div className="bento-photo-card card-yellow-hoodie">
            <img 
              src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80" 
              alt="E-Commerce Website Development" 
              className="bento-bg-photo"
            />
            <div className="bento-purple-overlay-card">
              <span className="bento-category-tag">E-COMMERCE & ONLINE STORES</span>
              <h3 className="bento-card-title">CUSTOM E-COMMERCE WEBSITES</h3>
              <p className="bento-card-desc">
                High-conversion online storefronts with cart checkout, UPI & Card payments, inventory sync, and WhatsApp order alerts.
              </p>
              <button onClick={onStartWebsite || onOpenRequirement} className="bento-action-btn">
                <span>Start E-Commerce Store</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Bento Card 2: Modern Responsive Websites */}
          <div className="bento-photo-card card-headphones-couch">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
              alt="Modern Website Design" 
              className="bento-bg-photo"
            />
            <div className="bento-purple-overlay-card">
              <span className="bento-category-tag">HIGH-PERFORMANCE WEB</span>
              <h3 className="bento-card-title">MODERN RESPONSIVE WEBSITES</h3>
              <p className="bento-card-desc">
                High-converting, responsive React & Next.js websites, custom landing pages, and interactive client portals.
              </p>
              <a href="#packages" className="bento-action-btn">
                <span>View Web Packages</span>
                <ChevronRight size={14} />
              </a>
            </div>
          </div>

          {/* Bento Card 3: Deep Navy Editorial Card with Looping Doodle Arrow */}
          <div className="bento-editorial-dark-card">
            <div className="editorial-dark-header">
              <div className="mini-yellow-square">SG</div>
              <span className="editorial-badge-label">STUDIO PROCESS</span>
            </div>

            <div className="editorial-headline-cluster">
              <h3 className="editorial-doodle-headline">
                HOW WE BUILD<br />
                YOUR WEBSITE<br />
                FROM ZERO TO LIVE.
              </h3>

              {/* Looping doodle arrow SVG */}
              <div className="doodle-loop-arrow" aria-hidden="true">
                <svg width="74" height="48" viewBox="0 0 74 48" fill="none">
                  <path 
                    d="M6 12C28 4 58 6 62 26C65 40 46 44 32 38" 
                    stroke="#ffe14d" 
                    strokeWidth="2.8" 
                    strokeLinecap="round" 
                  />
                  <path 
                    d="M38 31L31 38L37 44" 
                    stroke="#ffe14d" 
                    strokeWidth="2.8" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>
              </div>
            </div>

            <div className="editorial-bullets-list">
              <div className="editorial-bullet-row">
                <CheckCircle2 size={16} color="#ffe14d" />
                <span>1. Interactive Figma UI/UX prototype & design system approval</span>
              </div>
              <div className="editorial-bullet-row">
                <CheckCircle2 size={16} color="#ffe14d" />
                <span>2. Clean modern React & Next.js responsive engineering</span>
              </div>
              <div className="editorial-bullet-row">
                <CheckCircle2 size={16} color="#ffe14d" />
                <span>3. 30% upfront milestone deposit with escrow security</span>
              </div>
              <div className="editorial-bullet-row">
                <CheckCircle2 size={16} color="#ffe14d" />
                <span>4. Domain setup, SSL security & lightning cloud launch</span>
              </div>
            </div>
          </div>

          {/* Bento Card 4: Wide photo */}
          <div className="bento-wide-photo-card">
            <img 
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80" 
              alt="Engineering modern websites" 
              className="bento-wide-img"
            />
            <div className="wide-card-bottom-pill">
              <span className="pill-dot" />
              <span>Full-Cycle Custom Web Design & Web Engineering Studio</span>
            </div>
          </div>
        </div>

        {/* Detailed Capabilities Grid */}
        <div id="capabilities" className="services-catalog-wrap">
          <div className="catalog-header-split">
            <div>
              <span className="section-small-tag">STUDIO CAPABILITIES</span>
              <h3 className="catalog-title">What We Build For You</h3>
            </div>

            {/* Filter Tabs */}
            <div className="catalog-filter-tabs">
              {[
                { id: 'all', label: 'All Offerings' },
                { id: 'business', label: 'Business Sites' },
                { id: 'ecommerce', label: 'E-Commerce' },
                { id: 'portals', label: 'Portals & Apps' },
                { id: 'support', label: 'Hosting & Care' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="services-cards-grid">
            {filteredServices.map((srv) => (
              <div key={srv.id} className="service-editorial-card">
                <div className="service-card-top-row">
                  <span className="service-tag-purple">{srv.tag}</span>
                </div>

                <h4 className="service-card-heading">{srv.title}</h4>
                <p className="service-card-text">{srv.desc}</p>

                <div className="service-features-list">
                  {srv.features.map((feat, i) => (
                    <div key={i} className="service-feat-row">
                      <span className="feat-check-icon">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={onStartWebsite || onOpenRequirement}
                  className="service-card-cta-btn"
                >
                  <span>Build This Website</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Wave Transition Curving back to Coral Orange with Center Floating Circle */}
      <div className="collaborate-bottom-wave-wrap" aria-hidden="true">
        <div className="wave-center-floating-circle">
          <span>SG</span>
        </div>
        <svg 
          viewBox="0 0 1440 96" 
          fill="none" 
          preserveAspectRatio="none" 
          className="wave-svg-down"
        >
          <path 
            d="M0,0 C480,96 960,96 1440,0 L1440,96 L0,96 Z" 
            fill="#f05c3b" 
          />
        </svg>
      </div>
    </section>
  );
}
