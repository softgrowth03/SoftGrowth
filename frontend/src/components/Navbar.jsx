import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Shield, User, LogOut, ArrowRight, Sparkles, 
  LayoutDashboard, ChevronRight, ChevronDown, Globe, CreditCard 
} from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onOpenAuth, onOpenRequirement, onScrollToOffers, onOpenResources, currentView, setCurrentView }) {
  const { user, isAdmin, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuOpen]);

  const navLinks = [
    { label: 'Our Team', id: 'team' },
    { label: 'Websites', id: 'services' },
    { label: 'Capabilities', id: 'capabilities' },
    { label: 'Portfolio', id: 'work' },
    { label: 'Offers & Packages', id: 'packages' },
    { label: 'FAQ', id: 'faq' }
  ];

  const handleNavClick = (sectionId) => {
    setCurrentView('landing');
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleStartWebsite = () => {
    if (onScrollToOffers) {
      onScrollToOffers();
    } else if (onOpenRequirement) {
      onOpenRequirement();
    }
  };

  return (
    <>
      {/* Top Announcement Banner strictly for Modern Websites */}
      <div className="top-announcement-strip">
        <div className="announcement-content">
          <span>We engineer high-converting modern websites, e-commerce stores, and web portals</span>
          <button 
            onClick={handleStartWebsite} 
            className="announcement-link"
          >
            Explore Website Offers <ChevronRight size={13} />
          </button>
        </div>
      </div>

      <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Brand Logo */}
          <div onClick={() => setCurrentView('landing')}>
            <Logo size="default" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            {navLinks.map((link, idx) => (
              <button
                key={`${link.id}-${idx}`}
                onClick={() => handleNavClick(link.id)}
                className="nav-link-btn"
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={handleStartWebsite} 
              className="nav-link-btn highlight"
            >
              <Sparkles size={14} className="sparkle-icon" />
              <span>Start a Website</span>
            </button>
          </nav>

          {/* Action Controls & Auth */}
          <div className="nav-actions">
            {user ? (
              <div className="profile-dropdown-wrapper" ref={profileMenuRef}>
                <button 
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className={`profile-symbol-btn ${profileMenuOpen ? 'active' : ''}`}
                  title={`${user.name} - View Profile & Website Resources`}
                  aria-expanded={profileMenuOpen}
                >
                  <div className="profile-symbol-avatar">
                    <User size={16} />
                  </div>
                  <span className="profile-symbol-name">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className={`profile-chevron-arrow ${profileMenuOpen ? 'open' : ''}`} />
                </button>

                {profileMenuOpen && (
                  <div className="profile-dropdown-menu">
                    {/* Header: User Summary */}
                    <div className="dropdown-user-header">
                      <div className="dropdown-avatar-circle">
                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div className="dropdown-user-meta">
                        <span className="dropdown-user-name">{user.name}</span>
                        <span className="dropdown-user-email">{user.email}</span>
                        <span className="dropdown-role-badge">
                          {isAdmin ? 'Studio Admin' : 'Verified Client'}
                        </span>
                      </div>
                    </div>

                    <div className="dropdown-divider" />

                    {/* Navigation Buttons for Resources & Websites */}
                    <div className="dropdown-nav-buttons">
                      <button 
                        className="dropdown-nav-btn"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          if (onOpenResources) onOpenResources('websites');
                        }}
                      >
                        <div className="dropdown-btn-icon yellow">
                          <Globe size={16} />
                        </div>
                        <div className="dropdown-btn-text">
                          <span className="btn-main-title">My Websites & Projects</span>
                          <span className="btn-sub-text">Live milestone tracker & demos</span>
                        </div>
                      </button>

                      <button 
                        className="dropdown-nav-btn"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          if (onOpenResources) onOpenResources('profile');
                        }}
                      >
                        <div className="dropdown-btn-icon purple">
                          <User size={16} />
                        </div>
                        <div className="dropdown-btn-text">
                          <span className="btn-main-title">My Profile & Contacts</span>
                          <span className="btn-sub-text">WhatsApp number & location</span>
                        </div>
                      </button>

                      <button 
                        className="dropdown-nav-btn"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          if (onOpenResources) onOpenResources('invoices');
                        }}
                      >
                        <div className="dropdown-btn-icon coral">
                          <CreditCard size={16} />
                        </div>
                        <div className="dropdown-btn-text">
                          <span className="btn-main-title">Invoices & Receipts</span>
                          <span className="btn-sub-text">Milestone payment statements</span>
                        </div>
                      </button>

                      <button 
                        className="dropdown-nav-btn"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          handleStartWebsite();
                        }}
                      >
                        <div className="dropdown-btn-icon light">
                          <Sparkles size={16} />
                        </div>
                        <div className="dropdown-btn-text">
                          <span className="btn-main-title">Start a New Website</span>
                          <span className="btn-sub-text">Explore packages & offers</span>
                        </div>
                      </button>

                      {isAdmin && (
                        <button 
                          className="dropdown-nav-btn admin-btn"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            setCurrentView('admin');
                          }}
                        >
                          <div className="dropdown-btn-icon admin">
                            <Shield size={16} />
                          </div>
                          <div className="dropdown-btn-text">
                            <span className="btn-main-title">Admin Portal</span>
                            <span className="btn-sub-text">Manage client orders & quotes</span>
                          </div>
                        </button>
                      )}
                    </div>

                    <div className="dropdown-divider" />

                    {/* Bottom Logout Button */}
                    <button 
                      className="dropdown-logout-btn"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        logout();
                        setCurrentView('landing');
                      }}
                    >
                      <LogOut size={15} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="guest-auth-buttons">
                <button onClick={() => onOpenAuth('login')} className="btn-text-login">
                  Log in
                </button>
                <button onClick={() => onOpenAuth('register')} className="btn-yellow-pill">
                  Sign Up
                </button>
              </div>
            )}

            {/* Mobile Menu Hamburger */}
            <button 
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : 'closed'}`} aria-hidden={!mobileMenuOpen}>
            <div className="mobile-drawer-inner">
              <div className="mobile-links">
                {navLinks.map((link, idx) => (
                  <button
                    key={`m-${link.id}-${idx}`}
                    onClick={() => handleNavClick(link.id)}
                    className="mobile-nav-item"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleStartWebsite();
                  }}
                  className="mobile-nav-item primary"
                >
                  <Sparkles size={16} /> Start a Website Project
                </button>
              </div>

              <div className="mobile-auth-section">
                {user ? (
                  <div className="mobile-user-profile-card">
                    <div className="mobile-profile-header">
                      <div className="mobile-avatar-circle">
                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <span className="mobile-user-name">{user.name}</span>
                        <span className="mobile-user-role">{isAdmin ? 'Studio Admin' : 'Verified Client'}</span>
                      </div>
                    </div>

                    <div className="mobile-resource-buttons">
                      <button 
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onOpenResources) onOpenResources('websites');
                        }}
                        className="mobile-resource-item primary"
                      >
                        <Globe size={16} />
                        <span>My Websites & Projects</span>
                      </button>

                      <button 
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onOpenResources) onOpenResources('profile');
                        }}
                        className="mobile-resource-item"
                      >
                        <User size={16} />
                        <span>My Profile</span>
                      </button>

                      <button 
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onOpenResources) onOpenResources('invoices');
                        }}
                        className="mobile-resource-item"
                      >
                        <CreditCard size={16} />
                        <span>Invoices & Milestone Receipts</span>
                      </button>

                      {isAdmin && (
                        <button 
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setCurrentView('admin');
                          }}
                          className="mobile-resource-item admin"
                        >
                          <Shield size={16} />
                          <span>Admin Portal</span>
                        </button>
                      )}

                      <button 
                        onClick={() => { 
                          setMobileMenuOpen(false); 
                          logout(); 
                          setCurrentView('landing'); 
                        }} 
                        className="mobile-resource-item logout"
                      >
                        <LogOut size={16} />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mobile-guest-buttons">
                    <button onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }} className="btn-outline-full">
                      Log in
                    </button>
                    <button onClick={() => { setMobileMenuOpen(false); onOpenAuth('register'); }} className="btn-yellow-full">
                      Create Account
                    </button>
                  </div>
                )}
              </div>
            </div>
        </div>
      </header>
    </>
  );
}
