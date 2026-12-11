import React, { useState } from 'react';
import { ExternalLink, Eye, ArrowRight, Tag, Star } from 'lucide-react';

export default function WorkPortfolio({ onOpenRequirement, onStartWebsite }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    { label: 'All', count: 6 },
    { label: 'Business Websites', count: 2 },
    { label: 'E-Commerce Stores', count: 2 },
    { label: 'Web Portals & Apps', count: 2 }
  ];

  const projects = [
    {
      id: 1,
      title: 'Artisan Bakes & Cafe',
      category: 'Web Portals & Apps',
      tags: ['Online Ordering Portal', 'Digital QR Menu', 'UPI Checkout'],
      date: 'Oct 2026',
      badge: 'High-Speed Web App',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      description: 'Customer web ordering portal and responsive bakery website with real-time pre-orders, digital QR menu, and instant UPI checkout.',
      results: '+64% Online Direct Orders, 99 Mobile Speed',
      demoUrl: 'https://preview-cafe.softgrowth.local'
    },
    {
      id: 2,
      title: 'Apex Dental Care Clinic',
      category: 'Web Portals & Apps',
      tags: ['Patient Booking Web App', 'SEO Rank #1', 'Doctor Portal'],
      date: 'Sep 2026',
      badge: 'Web Portal & SEO #1',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
      description: 'Clean medical website and appointment booking web application with instant WhatsApp alerts, treatment cost calculator, and Google Map locality embed.',
      results: '3.2x New Local Patient Inquiries',
      demoUrl: 'https://preview-clinic.softgrowth.local'
    },
    {
      id: 3,
      title: 'Vogue Loom Fashion Boutique',
      category: 'E-Commerce Stores',
      tags: ['E-Commerce Web Store', 'Razorpay & UPI', 'Mobile Responsive'],
      date: 'Aug 2026',
      badge: 'E-Commerce Store',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      description: 'Contemporary fashion web store with instant UPI QR checkout, interactive lookbooks, and automated WhatsApp shipping updates.',
      results: '₹3.8L Monthly Online Sales Added',
      demoUrl: 'https://preview-boutique.softgrowth.local'
    },
    {
      id: 4,
      title: 'PrimeFit 24/7 Wellness Club',
      category: 'Business Websites',
      tags: ['Lead Generation Site', 'Class Schedules', 'Member Portal'],
      date: 'Jul 2026',
      badge: 'Conversion Optimized',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
      description: 'High-converting fitness club website with interactive membership pricing, class schedules, and WhatsApp trial booking.',
      results: '85 New Trial Bookings in 30 Days',
      demoUrl: 'https://preview-fitness.softgrowth.local'
    },
    {
      id: 5,
      title: 'GreenRoots Organic Express',
      category: 'E-Commerce Stores',
      tags: ['Grocery Web App', 'PWA Storefront', 'Local Delivery'],
      date: 'Jun 2026',
      badge: 'Fast Web App',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
      description: 'Ultra-fast organic produce ordering web store with one-tap reorders and automated localized delivery radius calculator.',
      results: '100% Mobile Order Adoption',
      demoUrl: 'https://preview-organic.softgrowth.local'
    },
    {
      id: 6,
      title: 'Urban Craft Studio',
      category: 'Business Websites',
      tags: ['Portfolio Website', 'Custom Interactive UI', 'Lead Capture'],
      date: 'May 2026',
      badge: 'Design Award',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      description: 'Architectural portfolio website with interactive project filters, high-resolution photo carousels, and client quote calculator.',
      results: '4.8x Higher Inbound Quote Conversions',
      demoUrl: 'https://preview-architects.softgrowth.local'
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="work" className="editorial-work-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="editorial-header-split">
          <div>
            <span className="editorial-badge-pill purple">FEATURED WORK</span>
            <h2 className="editorial-section-title">
              Our Latest Web Creations
            </h2>
          </div>
          <div className="work-action-wrap">
            <button onClick={onStartWebsite || onOpenRequirement} className="btn-yellow-pill">
              Build a Website Like These
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="editorial-categories-row">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`editorial-category-btn ${activeCategory === cat.label ? 'active' : ''}`}
            >
              <span>{cat.label}</span>
              <span className="cat-counter">({cat.count})</span>
            </button>
          ))}
        </div>

        {/* Portfolio Grid with Unsplash Images */}
        <div className="portfolio-cards-grid">
          {filteredProjects.map((proj) => (
            <div 
              key={proj.id} 
              className="editorial-portfolio-card"
              onClick={() => setSelectedProject(proj)}
            >
              {/* Unsplash Image Banner */}
              <div className="portfolio-unsplash-wrap">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="portfolio-main-img" 
                  loading="lazy"
                />
                
                <div className="preview-top-strip">
                  <span className="date-stamp">{proj.date}</span>
                  <span className="badge-stamp-purple">{proj.badge}</span>
                </div>

                <div className="preview-hover-overlay">
                  <span className="view-case-study-btn">
                    <Eye size={16} /> View Details & Results
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="portfolio-card-info">
                <div className="portfolio-tag-line">
                  {proj.tags.join(' • ')}
                </div>
                <h3 className="portfolio-proj-title">{proj.title}</h3>
                <p className="portfolio-proj-desc">{proj.description}</p>
                
                <div className="portfolio-results-bar">
                  <span className="result-label">Locality Impact:</span>
                  <span className="result-value-purple">{proj.results}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <div className="modal-dialog-box modal-lg" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span className="modal-subtitle-tag">{selectedProject.category} • {selectedProject.date}</span>
                  <h3 className="modal-title-text">{selectedProject.title}</h3>
                </div>
                <button onClick={() => setSelectedProject(null)} className="modal-close-icon">✕</button>
              </div>

              <div className="modal-body">
                {/* Image in Modal */}
                <div className="modal-project-img-box">
                  <img src={selectedProject.image} alt={selectedProject.title} className="modal-banner-img" />
                </div>

                <div className="modal-highlight-box lime-highlight">
                  <h4>Business Impact in Locality:</h4>
                  <p className="highlight-text">{selectedProject.results}</p>
                </div>

                <p className="modal-desc-para">{selectedProject.description}</p>

                <div className="tags-flex">
                  {selectedProject.tags.map((t, i) => (
                    <span key={i} className="detail-tag-pill">{t}</span>
                  ))}
                </div>
              </div>

              <div className="modal-footer">
                <button onClick={() => setSelectedProject(null)} className="btn-outline-pill">
                  Close Preview
                </button>
                <button 
                  onClick={() => {
                    setSelectedProject(null);
                    if (onStartWebsite) onStartWebsite();
                    else onOpenRequirement();
                  }} 
                  className="btn-lime-pill"
                >
                  Request a Site Like This
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
