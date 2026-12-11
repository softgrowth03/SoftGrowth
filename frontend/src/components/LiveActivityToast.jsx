import React, { useState, useEffect } from 'react';
import { Zap, MapPin, X } from 'lucide-react';

export default function LiveActivityToast({ onOpenRequirement, onStartWebsite }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [visible, setVisible] = useState(() => {
    // Check if user previously dismissed notifications
    try {
      return localStorage.getItem('sg_dismiss_notifications') !== 'true';
    } catch {
      return true;
    }
  });
  const [fade, setFade] = useState(true);

  const activities = [
    {
      title: 'E-Commerce Web Deposit Verified',
      business: 'Green Leaf Artisan Bakery',
      locality: 'Indiranagar Market',
      time: '14 mins ago',
      badge: 'Web Ordering Store'
    },
    {
      title: 'Web Portal Requirement Submitted',
      business: 'Apex Dental Care Clinic',
      locality: 'Civil Lines Road',
      time: '38 mins ago',
      badge: 'Clinic Web Platform'
    },
    {
      title: 'Custom Website Staging Approved',
      business: 'Vogue Loom Apparel Boutique',
      locality: 'Commercial Street',
      time: '2 hours ago',
      badge: 'E-Commerce Web Store'
    },
    {
      title: 'Business Website Deposit Paid',
      business: 'PrimeFit 24/7 Wellness',
      locality: 'Sector 5 Tech Hub',
      time: '3 hours ago',
      badge: 'High-Converting Web'
    }
  ];

  useEffect(() => {
    if (!visible) return;

    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIdx((prev) => (prev + 1) % activities.length);
        setFade(true);
      }, 400);
    }, 6000);

    return () => clearInterval(interval);
  }, [visible, activities.length]);

  const handleRemove = (e) => {
    e.stopPropagation();
    setFade(false);
    setTimeout(() => {
      setVisible(false);
      try {
        localStorage.setItem('sg_dismiss_notifications', 'true');
      } catch (err) {
        console.warn('Storage unavailable:', err);
      }
    }, 250);
  };

  if (!visible) return null;

  const item = activities[currentIdx];

  return (
    <div className={`live-activity-toast ${fade ? 'toast-fade-in' : 'toast-fade-out'}`}>
      <div className="toast-inner">
        <div className="toast-icon-bubble">
          <Zap size={14} color="#d4f933" />
        </div>

        <div className="toast-content" onClick={onStartWebsite || onOpenRequirement} style={{ cursor: 'pointer' }}>
          <div className="toast-status-line">
            <span className="toast-title">{item.title}</span>
            <span className="toast-time">• {item.time}</span>
          </div>
          <div className="toast-biz-line">
            <strong>{item.business}</strong>
          </div>
          <div className="toast-locality-line">
            <MapPin size={10} /> {item.locality} • <span className="toast-badge">{item.badge}</span>
          </div>
        </div>

        {/* Prominent Remove Button */}
        <button 
          onClick={handleRemove} 
          className="toast-remove-btn"
          aria-label="Remove notification"
          title="Remove notification"
        >
          <X size={12} strokeWidth={2.5} />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
}
