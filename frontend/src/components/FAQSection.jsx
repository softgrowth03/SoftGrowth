import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Send, CheckCircle2, MessageSquare, ArrowRight, Mail, RotateCcw } from 'lucide-react';
import { apiClient } from '../api/client';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);
  const [contactInput, setContactInput] = useState('');
  const [submittedContact, setSubmittedContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const faqs = [
    {
      q: 'Will my website work smoothly on all mobile phones and tablets?',
      a: 'Yes, 100%! Every website we build is crafted mobile-first. It automatically adapts seamlessly to all iPhone, Android, iPad, laptop, and desktop screen sizes with fluid animations and responsive typography.'
    },
    {
      q: 'Do you provide domain registration, SSL certificates, and web hosting?',
      a: 'Yes! All our packages include full domain configuration, free 1-year SSL encryption for HTTPS security, and high-speed cloud web hosting setup with automated backups and 99.9% uptime.'
    },
    {
      q: 'How does the 30% milestone deposit escrow work?',
      a: 'We operate with total transparency: to commence your website project, a 30% upfront deposit is paid securely via UPI, Card, or Net Banking. The remaining balance is settled only after you test and inspect the working website on our private staging server.'
    },
    {
      q: 'Can you integrate online payments (UPI, Razorpay, Cards) on our website?',
      a: 'Absolutely. We configure seamless payment gateways like Razorpay, Stripe, and direct UPI QR codes. You receive instant payment notifications via WhatsApp and email with zero platform commission.'
    },
    {
      q: 'How fast can you build and launch our website?',
      a: 'Starter websites take just 4 to 5 business days. Full custom business websites and appointment portals take 7 to 10 days. E-Commerce stores and custom web platforms take 10 to 14 days. You can track your live development progress anytime in your Client Dashboard.'
    }
  ];

  const handleQuickContact = async (e) => {
    e.preventDefault();
    const contactVal = contactInput.trim();
    if (!contactVal) return;

    setSubmitting(true);
    setSubmittedContact(contactVal);

    // 1. Save to MongoDB collection 'inquiries' via backend
    try {
      await apiClient.sendContact({
        contact: contactVal,
        email: contactVal.includes('@') ? contactVal : '',
        phone: !contactVal.includes('@') ? contactVal : '',
        message: 'Inquiry from Call-To-Action banner'
      });
    } catch (err) {
      console.warn('Backend contact save note:', err);
    }

    // 2. Dispatch email directly to softgrowth03@gmail.com
    try {
      await fetch('https://formsubmit.co/ajax/softgrowth03@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `🚀 New Website Inquiry from Soft-Growth: ${contactVal}`,
          client_contact: contactVal,
          contact_type: contactVal.includes('@') ? 'Email Address' : 'Phone Number',
          message: `A client posted their ${contactVal.includes('@') ? 'email' : 'phone number'} on the website: ${contactVal}. Please connect with them with a wireframe & quote within 2 hours.`,
          _template: 'table'
        })
      });
    } catch (err) {
      console.warn('Direct email dispatch note:', err);
    }

    setSubmitted(true);
    setSubmitting(false);
    setContactInput('');
  };

  return (
    <section id="contact" className="faq-editorial-section">
      <div className="section-container">

        {/* Big Dark Navy/Purple CTA Card Matching Reference Image */}
        <div className="editorial-cta-banner-card">
          <div className="cta-banner-left">
            {/* Small Yellow Brand Mark */}
            <div className="cta-brand-tag">
              <div className="cta-mini-yellow">SG</div>
              <span>MODERN WEBSITES STUDIO</span>
            </div>

            {/* Bold All-Caps Italic Headline */}
            <h2 className="cta-banner-headline">
              READY TO BUILD YOUR<br />
              MODERN WEBSITE?<br />
              – START TODAY!
            </h2>

            <p className="cta-banner-desc">
              Tell us about your website requirements. Receive an interactive wireframe, layout plan & transparent milestone quote within 2 hours.
            </p>

            {submitted ? (
              <div className="cta-success-box">
                <CheckCircle2 size={22} color="#ffe14d" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div className="cta-success-details">
                  <span className="cta-success-title">
                    Inquiry sent to softgrowth03@gmail.com!
                  </span>
                  <span className="cta-success-sub">
                    We received your contact (<strong>{submittedContact}</strong>). Our founders will review your requirements and reach out within 2 hours.
                  </span>
                  <div className="cta-success-actions">
                    <a 
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=softgrowth03@gmail.com&su=${encodeURIComponent(`Website Inquiry - ${submittedContact}`)}&body=${encodeURIComponent(`Hi Gowtham & Sankar,\n\nI just posted my contact (${submittedContact}) on your website.\nI would like to get a layout plan & quote for my business website.`)}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-success-gmail"
                    >
                      <Mail size={13} />
                      <span>Open in Gmail</span>
                    </a>
                    <button onClick={() => setSubmitted(false)} className="btn-success-reset">
                      <RotateCcw size={12} />
                      <span>Submit another contact</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickContact} className="cta-inquiry-form">
                <div className="cta-input-cluster">
                  <input 
                    type="text" 
                    placeholder="Enter your email or phone number..." 
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    required
                    className="cta-text-input"
                  />
                  <button type="submit" disabled={submitting} className="btn-yellow-submit">
                    {submitting ? 'Sending...' : 'Get Started'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Yellow Photo Frame with smiling professional holding laptop */}
          <div className="cta-banner-right">
            <div className="cta-yellow-photo-box">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=700&q=80" 
                alt="Smiling professional holding laptop" 
                className="cta-portrait-img"
              />
              <div className="cta-verified-badge">
                <CheckCircle2 size={13} color="#121217" />
                <span>Verified Studio Team</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div id="faq" className="faq-accordion-container">
          <div className="faq-header-center">
            <span className="faq-small-tag">COMMON QUESTIONS</span>
            <h3 className="faq-section-title">Everything You Need to Know</h3>
          </div>

          <div className="faq-accordion-items">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className={`editorial-faq-card ${isOpen ? 'open' : ''}`}>
                  <button 
                    className="editorial-faq-btn"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span className="faq-question-text">{faq.q}</span>
                    <span className="faq-chevron-icon">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="editorial-faq-body">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
