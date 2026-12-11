import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkPortfolio from './components/WorkPortfolio';
import Services from './components/Services';
import Packages from './components/Packages';
import TeamSection from './components/TeamSection';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

import AuthModal from './components/AuthModal';
import RequirementWizard from './components/RequirementWizard';
import PaymentModal from './components/PaymentModal';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import ClientResourcesModal from './components/ClientResourcesModal';
import { useAuth } from './context/AuthContext';
import './App.css';

export default function App() {
  const { user, isAdmin } = useAuth();

  // Navigation views: 'landing' | 'admin' | 'dashboard'
  const [currentView, setCurrentView] = useState('landing');

  // Modals state
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [wizardModal, setWizardModal] = useState({ open: false, initialPkg: null });
  const [paymentModal, setPaymentModal] = useState({ open: false, paymentInfo: null });
  const [resourcesModal, setResourcesModal] = useState({ open: false, tab: 'websites' });

  const handleOpenResources = (tab = 'websites') => {
    setResourcesModal({ open: true, tab });
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthModal({ open: true, mode });
  };

  const handleOpenRequirement = (pkg = null) => {
    setWizardModal({ open: true, initialPkg: pkg });
  };

  const handleProceedToPayment = (paymentData) => {
    // Close wizard and open payment modal
    setWizardModal({ open: false, initialPkg: null });
    setPaymentModal({ open: true, paymentInfo: paymentData });
  };

  const handlePaymentSuccess = (paymentRecord) => {
    // Keep user on the overall website and display their updated website resources
    setTimeout(() => {
      setPaymentModal({ open: false, paymentInfo: null });
      setCurrentView('landing');
      setResourcesModal({ open: true, tab: 'websites' });
    }, 2500);
  };

  const handleSelectPackageFromSection = (pkg) => {
    handleOpenRequirement(pkg);
  };

  // Smooth scroll redirect to Packages & Offers Section
  const handleScrollToOffers = () => {
    if (currentView !== 'landing') {
      setCurrentView('landing');
      setTimeout(() => {
        const el = document.getElementById('offers') || document.getElementById('packages');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById('offers') || document.getElementById('packages');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll Reveal Observer for individual landing page content (cards & text, Except Hero)
  useEffect(() => {
    if (currentView !== 'landing') return;

    let observer;
    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -40px 0px'
        }
      );

      // Select individual content elements (cards, text clusters, banners, grids) - strictly excluding Hero
      const contentSelectors = [
        // Section headers & intro texts
        'section:not(#hero) .editorial-header-split',
        'section:not(#hero) .editorial-section-header-center',
        'section:not(#hero) .collaborate-header-block',
        'section:not(#hero) .collaborate-subtext-grid',
        'section:not(#hero) .services-section-header-row',
        'section:not(#hero) .stories-header-center',
        'section:not(#hero) .faq-header-center',

        // Cards & Interactive Modules
        'section:not(#hero) .specialist-showcase-card',
        'section:not(#hero) .collaborate-bento-grid > div',
        'section:not(#hero) .service-editorial-card',
        'section:not(#hero) .editorial-categories-row',
        'section:not(#hero) .editorial-portfolio-card',
        'section:not(#hero) .editorial-package-card',
        'section:not(#hero) .stories-cards-overlap-row',
        'section:not(#hero) .stories-doodle-arrow',
        'section:not(#hero) .editorial-cta-banner-card',
        'section:not(#hero) .editorial-faq-card',

        // Footer elements
        'footer .footer-giant-wordmark-wrap',
        'footer .footer-columns-grid > div',
        'footer .footer-bottom-bar'
      ];

      const targets = document.querySelectorAll(contentSelectors.join(', '));
      targets.forEach((el) => {
        el.classList.add('landing-content-reveal');

        // If content is already in the viewport upon mount, reveal immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 30 && rect.bottom > 0) {
          el.classList.add('revealed');
        } else {
          observer.observe(el);
        }
      });
    }, 60);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [currentView]);

  return (
    <div className="app-root-layout">
      {/* Universal Navigation Header */}
      <Navbar 
        onOpenAuth={handleOpenAuth}
        onOpenRequirement={handleScrollToOffers}
        onScrollToOffers={handleScrollToOffers}
        onOpenResources={handleOpenResources}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {/* Main Content Area */}
      <main className="main-viewport">
        {currentView === 'landing' && (
          <>
            <Hero 
              onOpenRequirement={handleScrollToOffers} 
              onStartWebsite={handleScrollToOffers}
              onExploreWork={() => {
                const el = document.getElementById('work');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <TeamSection 
              onOpenRequirement={handleScrollToOffers} 
              onStartWebsite={handleScrollToOffers} 
            />
            <Services 
              onOpenRequirement={handleScrollToOffers} 
              onStartWebsite={handleScrollToOffers} 
            />
            <WorkPortfolio 
              onOpenRequirement={handleScrollToOffers} 
              onStartWebsite={handleScrollToOffers} 
            />
            <Packages onSelectPackage={handleSelectPackageFromSection} />
            <Testimonials />
            <FAQSection />
          </>
        )}

        {currentView === 'admin' && (
          <AdminDashboard 
            onBackToHome={() => setCurrentView('landing')} 
          />
        )}

        {currentView === 'dashboard' && (
          <UserDashboard 
            onBackToHome={() => setCurrentView('landing')}
            onOpenRequirement={() => handleOpenRequirement()}
            onPayDeposit={(payInfo) => setPaymentModal({ open: true, paymentInfo: payInfo })}
          />
        )}
      </main>

      {/* Universal Footer */}
      {currentView === 'landing' && (
        <Footer 
          onOpenRequirement={handleScrollToOffers}
          onStartWebsite={handleScrollToOffers}
          setCurrentView={setCurrentView}
        />
      )}

      {/* Auth Modal (Login / Register / Demo fast-switches) */}
      {authModal.open && (
        <AuthModal 
          initialMode={authModal.mode}
          onClose={() => setAuthModal({ open: false, mode: 'login' })}
          onSuccess={(loggedInUser) => {
            if (loggedInUser.role === 'admin') {
              setCurrentView('admin');
            } else {
              // Keep the overall website intact, provide their website resources right away
              setCurrentView('landing');
              setResourcesModal({ open: true, tab: 'websites' });
            }
          }}
        />
      )}

      {/* Client Website Resources Modal (My Profile, Previous Websites, Invoices) */}
      {resourcesModal.open && (
        <ClientResourcesModal 
          initialTab={resourcesModal.tab}
          onClose={() => setResourcesModal({ open: false, tab: 'websites' })}
          onOpenRequirement={handleScrollToOffers}
          onPayDeposit={(payInfo) => setPaymentModal({ open: true, paymentInfo: payInfo })}
        />
      )}

      {/* Requirement Submission Wizard */}
      {wizardModal.open && (
        <RequirementWizard 
          initialPackage={wizardModal.initialPkg}
          onClose={() => setWizardModal({ open: false, initialPkg: null })}
          onProceedToPayment={handleProceedToPayment}
        />
      )}

      {/* Fee Payment Modal */}
      {paymentModal.open && (
        <PaymentModal 
          paymentInfo={paymentModal.paymentInfo}
          onClose={() => setPaymentModal({ open: false, paymentInfo: null })}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

