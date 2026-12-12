import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Laptop, Globe, ShieldCheck, Zap } from 'lucide-react';

export default function Hero({ onOpenRequirement, onStartWebsite, onExploreWork }) {
  const heroRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    // Trigger initial entrance animation right after mount
    const rafId = requestAnimationFrame(() => {
      setIsInView(true);
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);
  // 7 Real Local Business Customers who built their websites with Soft-Growth
  const clientCards = [
    {
      id: 1,
      name: 'Rohan Sharma',
      role: 'Owner, Artisan Bakery',
      bg: '#ffe14d',
      rotate: '-3deg',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Priya Patel',
      role: 'Founder, Loom Silk Store',
      bg: '#9b72cf',
      rotate: '2deg',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Dr. Vivek Malhotra',
      role: 'Chief, Apex Dental Clinic',
      bg: '#fff0a5',
      rotate: '-1deg',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 4,
      name: 'Vikram Verma',
      role: 'Director, PrimeFit Club',
      bg: '#6e38f7',
      rotate: '3deg',
      image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 5,
      name: 'Kavita Sundaram',
      role: 'Founder, Organic Greens',
      bg: '#ff7a59',
      rotate: '-2deg',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 6,
      name: 'Arjun Nambiar',
      role: 'Principal, Urban Studio',
      bg: '#c4d7ed',
      rotate: '1deg',
      image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 7,
      name: 'Sneha Reddy',
      role: 'CEO, Bloom Ayurvedic',
      bg: '#2b1b4d',
      rotate: '4deg',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero-editorial-section ${isInView ? 'hero-in-view' : 'hero-out-view'}`}
    >
      <div className="section-container hero-editorial-container">
        
        {/* Top Floating Badge & Hand-Drawn Sketch Arrow */}
        <div className="hero-top-badge-row">
          <div className="hero-purple-sticker-badge">
            <Sparkles size={13} />
            <span>WE BUILD MODERN WEBSITES</span>
          </div>

          {/* Hand-drawn doodle arrow SVG curving gracefully from badge down towards headline */}
          <div className="hero-top-doodle-arrow" aria-hidden="true">
            <svg width="72" height="46" viewBox="0 0 72 46" fill="none">
              <path 
                d="M6 10 C 26 2, 54 8, 62 34" 
                stroke="#fff0a5" 
                strokeWidth="2.8" 
                strokeLinecap="round" 
              />
              <path 
                d="M48 30 L 63 36 L 66 22" 
                stroke="#fff0a5" 
                strokeWidth="2.8" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>
        </div>

        {/* Big Bold All-Caps Italic Editorial Headline: Focused strictly on Websites */}
        <h1 className="hero-editorial-title">
          WE BUILD MODERN<br />
          & HIGH-CONVERTING WEBSITES
        </h1>

        {/* Subtext and Action Button Row with Doodle Arrow */}
        <div className="hero-subtext-action-row">
          <p className="hero-editorial-subtext">
            Bespoke business websites, responsive web apps, and e-commerce stores. Engineered with clean code, lightning speed, and 30% milestone deposit protection.
          </p>

          <div className="hero-cta-doodle-cluster">
            {/* Doodle arrow pointing directly to the yellow button */}
            <div className="cta-pointing-doodle" aria-hidden="true">
              <svg width="60" height="28" viewBox="0 0 60 28" fill="none">
                <path 
                  d="M4 14 C 20 6, 40 6, 52 14" 
                  stroke="#fff0a5" 
                  strokeWidth="2.8" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M42 6 L 54 14 L 42 22" 
                  stroke="#fff0a5" 
                  strokeWidth="2.8" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>

            <button onClick={onStartWebsite || onOpenRequirement} className="btn-yellow-hero-cta">
              <span>Start Your Website</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Horizontal 7-Card Portrait Gallery (Happy Customers Who Built Websites with Us) - Staggered Floating Cards */}
        <div className="hero-talent-cards-strip">
          {clientCards.map((client, idx) => (
            <div 
              key={client.id}
              className={`talent-card-float-wrap ${idx % 2 === 0 ? 'float-odd' : 'float-even'}`}
              style={{
                animationDelay: `${idx * 0.38}s`,
                animationDuration: `${3.5 + (idx % 3) * 0.45}s`
              }}
            >
              <div 
                className="talent-sticker-card"
                style={{
                  backgroundColor: client.bg,
                  transform: `rotate(${client.rotate})`
                }}
              >
                <div className="talent-card-photo-box">
                  <img src={client.image} alt={client.name} className="talent-card-img" />
                </div>
                <div className="talent-card-mini-info">
                  <span className="talent-mini-name">{client.name}</span>
                  <span className="talent-mini-role">{client.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Feature Pillars: Dedicated strictly to Web Products */}
        <div className="hero-feature-pillars-strip">
          <div className="feature-pillar-item">
            <div className="pillar-icon-circle">
              <Laptop size={20} color="#ffffff" />
            </div>
            <div className="pillar-text-group">
              <h4 className="pillar-title">100% Responsive Design</h4>
              <p className="pillar-desc">
                Pixel-perfect rendering on smartphones, tablets, and desktops with sub-second page loads.
              </p>
            </div>
          </div>

          <div className="feature-pillar-item">
            <div className="pillar-icon-circle">
              <Globe size={20} color="#ffffff" />
            </div>
            <div className="pillar-text-group">
              <h4 className="pillar-title">Modern Custom Websites</h4>
              <p className="pillar-desc">
                High-converting React & Next.js web applications, e-commerce stores, and booking portals.
              </p>
            </div>
          </div>

          <div className="feature-pillar-item">
            <div className="pillar-icon-circle">
              <ShieldCheck size={20} color="#ffffff" />
            </div>
            <div className="pillar-text-group">
              <h4 className="pillar-title">30% Milestone Escrow</h4>
              <p className="pillar-desc">
                Pay only 30% upfront deposit to commence; settle the balance after inspecting your live website.
              </p>
            </div>
          </div>

          <div className="feature-pillar-item">
            <div className="pillar-icon-circle">
              <Zap size={20} color="#ffffff" />
            </div>
            <div className="pillar-text-group">
              <h4 className="pillar-title">Fast Agile Sprints</h4>
              <p className="pillar-desc">
                Rapid 4 to 10 days turnaround with direct access to our web engineering team.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Smooth Concave Wave Transition into White Section */}
      <div className="hero-bottom-wave-divider" aria-hidden="true">
        <svg 
          viewBox="0 0 1440 96" 
          fill="none" 
          preserveAspectRatio="none" 
          className="wave-svg"
        >
          <path 
            d="M0,0 C360,64 1080,64 1440,0 L1440,96 L0,96 Z" 
            fill="#ffffff" 
          />
        </svg>
      </div>
    </section>
  );
}
