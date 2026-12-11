import React from 'react';
import { Star, ArrowRight, Sparkles, GraduationCap, Clock, CheckCircle2 } from 'lucide-react';

export default function TeamSection({ onOpenRequirement, onStartWebsite }) {
  const team = [
    {
      id: 'gowtham',
      name: 'Gowtham Dasari',
      badgeName: 'Gowtham Dasari',
      badgeRole: 'Full Stack Developer',
      role: 'Full Stack Developer & Technical Architect',
      degree: 'B.Tech in CSE',
      experience: '3+ Years Experience',
      image: '/Gemini_Generated_Image_1dw3ae1dw3ae1dw3-removebg-preview.png',
      awardTitle: 'Technical',
      awardSubtitle: 'Architect',
      rating: 5,
      bio: 'Full stack developer with a B.Tech in CSE and 3+ years experience in website development. Expert in scalable folder architecture designing, high-converting frontend UI/UX, and robust backend logic writing.',
      skills: [
        'Folder Architecture Designing',
        'Frontend UI/UX Development',
        'Backend Logic Writing & APIs',
        'Full-Stack Website Engineering'
      ],
      circleLeft: '#6e38f7',
      circleRight: '#f05c3b',
      btnText: 'Contact Gowtham',
      whatsappUrl: 'https://wa.me/919052743029?text=Hi%20Gowtham,%20I%20would%20like%20to%20discuss%20building%20a%20website%20with%20Soft-Growth.'
    },
    {
      id: 'sankar',
      name: 'Sankar',
      badgeName: 'Sankar',
      badgeRole: 'Freelance Manager',
      role: 'Client & Operations Manager',
      degree: 'B.Tech in CSE',
      experience: '3+ Years Experience',
      image: '/Sankar_proffesional-removebg-preview.png',
      awardTitle: 'Client',
      awardSubtitle: 'Operations',
      rating: 5,
      bio: 'Freelance manager dedicated to bringing up clients and leading project partnerships. With a B.Tech in CSE and 3+ years experience, excels in managing skills, communication skills, and seamless people collaboration.',
      skills: [
        'Client Acquisition & Partnerships',
        'High-Impact Communication Skills',
        'People & Team Collaboration',
        'Project & Milestone Management'
      ],
      circleLeft: '#6e38f7',
      circleRight: '#f05c3b',
      btnText: 'Connect with Sankar',
      whatsappUrl: 'https://wa.me/919398965591?text=Hi%20Sankar,%20I%20would%20like%20to%20discuss%20a%20website%20project%20for%20my%20business.'
    }
  ];

  return (
    <section id="team" className="editorial-team-section">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="editorial-header-split">
          <div>
            <span className="editorial-badge-pill purple">
              <Sparkles size={13} />
              <span>THE CORE TEAM</span>
            </span>
            <h2 className="editorial-section-title">
              Meet Gowtham & Sankar
            </h2>
            <p className="team-section-subtitle">
              Direct access to our full-stack developer and freelance operations manager. No middlemen, no confusion — expert engineering and transparent communication from day one.
            </p>
          </div>
          <div className="team-header-cta-wrap">
            <button onClick={onStartWebsite || onOpenRequirement} className="btn-yellow-pill">
              <span>Start Your Project</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* 2-Column Specialists Showcase with Reference Composition Cards */}
        <div className="specialists-two-col-grid">
          {team.map((member) => (
            <div key={member.id} className="specialist-showcase-card">
              
              {/* Graphic Stage with Overlapping Circles & Cutout Portrait */}
              <div className="specialist-graphic-stage">
                
                {/* Background Overlapping Graphic Circles */}
                <div 
                  className="graphic-circle circle-purple" 
                  style={{ backgroundColor: member.circleLeft }}
                  aria-hidden="true" 
                />
                <div 
                  className="graphic-circle circle-orange" 
                  style={{ backgroundColor: member.circleRight }}
                  aria-hidden="true" 
                />

                {/* Cutout Portrait with Rounded Bottom Arc */}
                <div className="specialist-cutout-wrap">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="specialist-cutout-img"
                    loading="lazy"
                  />
                </div>

                {/* Floating Top-Left Card: Name, Role & 5 Golden Stars */}
                <div className="floating-specialist-card top-left-badge">
                  <div className="badge-name">{member.badgeName}</div>
                  <div className="badge-role">{member.badgeRole}</div>
                  <div className="badge-stars-row">
                    {[...Array(member.rating)].map((_, i) => (
                      <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>

                {/* Floating Bottom-Right Card: Golden Ribbon Medal & Award Label */}
                <div className="floating-specialist-card bottom-right-badge">
                  <div className="award-medal-icon-wrap" aria-hidden="true">
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                      {/* Ribbon tails */}
                      <path d="M12 20L8 31L14 28L18 31L16 20" fill="#f43f5e" />
                      <path d="M22 20L26 31L20 28L16 31L18 20" fill="#e11d48" />
                      {/* Outer medal circle with gradient */}
                      <circle cx="17" cy="14" r="11" fill="url(#goldGrad)" stroke="#f59e0b" strokeWidth="1.5" />
                      {/* Inner ring */}
                      <circle cx="17" cy="14" r="8.5" fill="#fef3c7" stroke="#fbbf24" strokeWidth="0.8" />
                      {/* Star inside medal */}
                      <path d="M17 9.5L18.4 12.8L22 13.2L19.3 15.6L20.1 19.1L17 17.3L13.9 19.1L14.7 15.6L12 13.2L15.6 12.8L17 9.5Z" fill="#f59e0b" />
                      <defs>
                        <linearGradient id="goldGrad" x1="6" y1="3" x2="28" y2="25" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#fde047" />
                          <stop offset="1" stopColor="#eab308" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="award-text-col">
                    <div className="award-title">{member.awardTitle}</div>
                    <div className="award-subtitle">{member.awardSubtitle}</div>
                  </div>
                </div>

              </div>

              {/* Bottom Editorial Details Card */}
              <div className="specialist-bottom-details">
                
                {/* Badges: Degree & Experience */}
                <div className="details-badges-row">
                  <span className="spec-badge-degree">
                    <GraduationCap size={13} color="#6e38f7" />
                    <span>{member.degree}</span>
                  </span>
                  <span className="spec-badge-exp">
                    <Clock size={12} color="#121217" />
                    <span>{member.experience}</span>
                  </span>
                </div>

                <div className="details-header-row">
                  <div>
                    <h3 className="specialist-full-name">{member.name}</h3>
                    <h4 className="specialist-full-role">{member.role}</h4>
                  </div>
                </div>

                <p className="specialist-bio-para">{member.bio}</p>

                {/* Core Expertise Checklist */}
                <div className="specialist-skills-grid">
                  {member.skills.map((skill, idx) => (
                    <div key={idx} className="skill-check-item">
                      <CheckCircle2 size={13} color="#6e38f7" className="skill-check-svg" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>

                {/* Direct WhatsApp Action Link */}
                <a 
                  href={member.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-consult-specialist"
                >
                  <span>{member.btnText}</span>
                  <ArrowRight size={14} />
                </a>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
