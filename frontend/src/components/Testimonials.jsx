import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 'priya',
      name: 'Priya Sharma',
      role: 'Owner, Green Leaf Artisan Bakery',
      locality: 'Indiranagar Market',
      photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
      quote: 'Soft-Growth built our online ordering website. Weekend pickup orders and table reservations jumped by 64%! Customers constantly compliment the lightning-fast mobile menu and instant UPI checkout.',
      rating: 5,
      cardBg: '#ffde59',
      textColor: '#121217',
      tag: 'Online Ordering Web Portal',
      tagBg: '#f472b6',
      tagColor: '#ffffff',
      rotation: '-6deg',
      zIndex: 2
    },
    {
      id: 'malhotra',
      name: 'Dr. Vivek Malhotra',
      role: 'Chief Surgeon, Apex Dental Clinic',
      locality: 'Civil Lines Road',
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80',
      quote: 'The patient appointment booking website made scheduling completely automated. We ranked #1 on Google for local searches and our front desk inquiries doubled.',
      rating: 5,
      cardBg: '#ffffff',
      textColor: '#121217',
      tag: 'Clinic Booking Website',
      tagBg: '#6e38f7',
      tagColor: '#ffffff',
      rotation: '2deg',
      zIndex: 4,
      isCenterElevated: true
    },
    {
      id: 'kavita',
      name: 'Kavita Sundaram',
      role: 'Founder, Loom & Silk Boutique',
      locality: 'Commercial Street',
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      quote: 'Our custom e-commerce web store took online sales to another level. Orders come in smoothly with instant UPI payments and the 30% milestone deposit model gave us total peace of mind.',
      rating: 5,
      cardBg: '#6e38f7',
      textColor: '#ffffff',
      tag: 'E-Commerce Web Store',
      tagBg: '#ffe14d',
      tagColor: '#121217',
      rotation: '8deg',
      zIndex: 1
    }
  ];

  return (
    <section id="testimonials" className="stories-results-section">
      <div className="section-container">

        {/* Section Header */}
        <div className="stories-header-center">
          <h2 className="stories-display-title">
            REAL STORIES,<br />
            REAL RESULTS
          </h2>
        </div>

        {/* Fanned Overlapping Cards with Hand-Drawn Black Doodle Arrows */}
        <div className="stories-fanned-container">
          
          {/* Left Hand-Drawn Doodle Arrow pointing down-right to the cards */}
          <div className="stories-doodle-arrow arrow-left" aria-hidden="true">
            <svg width="120" height="70" viewBox="0 0 120 70" fill="none">
              <path 
                d="M10 12C36 6 82 14 96 48" 
                stroke="#121217" 
                strokeWidth="5" 
                strokeLinecap="round" 
              />
              <path 
                d="M74 44L98 50L96 26" 
                stroke="#121217" 
                strokeWidth="5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>

          {/* Right Hand-Drawn Doodle Arrow pointing down-left to the cards */}
          <div className="stories-doodle-arrow arrow-right" aria-hidden="true">
            <svg width="120" height="70" viewBox="0 0 120 70" fill="none">
              <path 
                d="M110 12C84 6 38 14 24 48" 
                stroke="#121217" 
                strokeWidth="5" 
                strokeLinecap="round" 
              />
              <path 
                d="M46 44L22 50L24 26" 
                stroke="#121217" 
                strokeWidth="5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>

          {/* Overlapping Cards Cluster */}
          <div className="stories-cards-overlap-row">
            {reviews.map((rev) => (
              <div 
                key={rev.id}
                className={`story-tilted-card ${rev.isCenterElevated ? 'center-elevated' : ''}`}
                style={{
                  backgroundColor: rev.cardBg,
                  color: rev.textColor,
                  transform: `rotate(${rev.rotation})`,
                  zIndex: rev.zIndex
                }}
              >
                {/* Author Info & Avatar */}
                <div className="story-card-top-row">
                  <div className="story-author-profile">
                    <img src={rev.photo} alt={rev.name} className="story-avatar-img" />
                    <div className="story-author-details">
                      <h4 className="story-name" style={{ color: rev.textColor }}>{rev.name}</h4>
                      <span className="story-role" style={{ color: rev.cardBg === '#6e38f7' ? 'rgba(255,255,255,0.75)' : '#64748b' }}>
                        {rev.role}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stars Rating */}
                <div className="story-stars-row">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={15} 
                      fill={rev.cardBg === '#ffde59' ? '#d97706' : '#eab308'} 
                      color={rev.cardBg === '#ffde59' ? '#d97706' : '#eab308'} 
                    />
                  ))}
                </div>

                {/* Quote Body */}
                <p className="story-quote-text" style={{ color: rev.textColor }}>
                  "{rev.quote}"
                </p>

                {/* Bottom Tag & Quotation Mark */}
                <div className="story-card-bottom-row">
                  <span 
                    className="story-pill-badge"
                    style={{
                      backgroundColor: rev.tagBg,
                      color: rev.tagColor
                    }}
                  >
                    {rev.tag}
                  </span>

                  <Quote 
                    size={28} 
                    color={rev.cardBg === '#6e38f7' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'} 
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
