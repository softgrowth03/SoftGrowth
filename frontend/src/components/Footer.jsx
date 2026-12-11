import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Globe } from 'lucide-react';

const GMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=softgrowth03@gmail.com&su=Website%20Inquiry%20-%20Soft-Growth';

export default function Footer({ onOpenRequirement, onStartWebsite, setCurrentView }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEmailClick = (e) => {
    // Directly open Gmail compose tab in Chrome / desktop browser
    const isMobile = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      window.open(GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer className="editorial-footer-section">
      <div className="section-container">

        {/* Massive Editorial Brand Wordmark with Looping Doodle Arrow & Copyright Circle */}
        <div className="footer-giant-wordmark-wrap">
          <div className="wordmark-container">
            <h1 className="footer-giant-title">SOFT-GROWTH</h1>
            
            {/* Huge bold hand-drawn doodle arrow swooping through the wordmark */}
            <div className="wordmark-doodle-arrow" aria-hidden="true">
              <svg width="240" height="110" viewBox="0 0 240 110" fill="none">
                <path 
                  d="M16 88C64 96 112 50 148 40C182 30 206 58 190 76C176 92 142 82 158 54C172 30 208 18 228 14" 
                  stroke="#121217" 
                  strokeWidth="8" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M198 12L232 14L224 46" 
                  stroke="#121217" 
                  strokeWidth="8" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>

            {/* Copyright Circle Mark */}
            <div className="wordmark-copyright-circle">
              <span>©</span>
            </div>
          </div>
        </div>

        {/* Multi-Column Clean Navigation Grid */}
        <div className="footer-columns-grid">
          {/* Col 1: Bio */}
          <div className="footer-col-bio">
            <h4 className="footer-col-heading">SOFT-GROWTH</h4>
            <p className="footer-bio-text">
              Specialized software studio engineering high-performance custom websites, e-commerce stores, and web portals for local businesses and modern startups.
            </p>
            <div className="footer-locality-tag">
              <span>💻 Custom React Websites & 🛍️ E-Commerce Stores</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="footer-col-links">
            <h4 className="footer-col-heading">SERVICES</h4>
            <ul className="footer-links-list">
              <li><span>Custom React & Next Websites</span></li>
              <li><span>E-Commerce Web Stores</span></li>
              <li><span>Clinic & Booking Portals</span></li>
              <li><span>Custom Web Platforms</span></li>
              <li><span>Cloud Web Hosting & Care</span></li>
            </ul>
          </div>

          {/* Col 3: Packages */}
          <div className="footer-col-links">
            <h4 className="footer-col-heading">PACKAGES</h4>
            <ul className="footer-links-list">
              <li><a href="#packages">Starter Business Website</a></li>
              <li><a href="#packages">Growth Web & Booking Portal</a></li>
              <li><a href="#packages">E-Commerce Web Store</a></li>
              <li><a href="#packages">Custom Web Platform</a></li>
              <li>
                <button onClick={onStartWebsite || onOpenRequirement} className="footer-link-highlight">
                  Get Free Quote →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: About / Company */}
          <div className="footer-col-links">
            <h4 className="footer-col-heading">ABOUT</h4>
            <ul className="footer-links-list">
              <li><a href="#team">Our Studio Team</a></li>
              <li><a href="#services">How It Works</a></li>
              <li><a href="#faq">Milestone Safety</a></li>
              <li><a href="#faq">Client Testimonials</a></li>
              <li><span>Terms & Privacy</span></li>
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div className="footer-col-links">
            <h4 className="footer-col-heading">CONTACT</h4>
            <ul className="footer-links-list contact-list">
              <li>
                <Mail size={13} />
                <a 
                  href={GMAIL_COMPOSE_URL}
                  onClick={handleEmailClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in Gmail (softgrowth03@gmail.com)"
                >
                  softgrowth03@gmail.com
                </a>
              </li>
              <li>
                <Phone size={13} />
                <a href="tel:+919398965591">+91 9398965591</a>
              </li>
              <li>
                <Phone size={13}/>
                <a href="tel:+919052743029">+91 9052743029</a>
              </li>
              <li>
                <MapPin size={13} />
                <span>Locality Tech Hub, Main Rd</span>
              </li>
              <li>
                <Globe size={13} />
                <span>Indiranagar & Beyond</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright-text">
            © 2026 Soft-Growth Freelance Web Studio. All rights reserved.
          </p>
          <button onClick={scrollToTop} className="footer-scroll-top-btn" title="Back to top">
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
