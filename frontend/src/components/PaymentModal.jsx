import React, { useState } from 'react';
import { 
  CheckCircle2, QrCode, CreditCard, Building2, Zap, 
  ShieldCheck, Copy, Check, Lock, Download, ArrowRight, Printer 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { apiClient } from '../api/client';

export default function PaymentModal({ 
  paymentInfo, 
  onClose, 
  onSuccess 
}) {
  const [method, setMethod] = useState('upi'); // upi | card | netbanking
  const [processing, setProcessing] = useState(false);
  const [completedPayment, setCompletedPayment] = useState(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState(paymentInfo?.business_name || '');

  // UPI State
  const upiId = 'softgrowth.freelance@icici';

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // fallback if confetti fails
    }
  };

  const copyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleExecutePayment = async (selectedMethod = method) => {
    setErrorMsg('');
    setProcessing(true);

    try {
      const payload = {
        requirement_id: paymentInfo.requirement_id,
        amount: paymentInfo.deposit_amount,
        payment_method: selectedMethod.toUpperCase(),
        payer_name: paymentInfo.business_name || 'Client',
        payer_email: paymentInfo.email || ''
      };

      const res = await apiClient.processPayment(payload);
      if (res.payment) {
        setCompletedPayment(res.payment);
        triggerConfetti();
        if (onSuccess) {
          onSuccess(res.payment);
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'Payment simulation failed. Please retry.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="payment-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="payment-modal-header">
          <div>
            <span className="payment-modal-tag">
              <ShieldCheck size={14} color="#00f5d4" /> 256-Bit Encrypted Escrow Gateway
            </span>
            <h3>{completedPayment ? 'Payment Successful!' : 'Website Project Upfront Fee Payment'}</h3>
          </div>
          <button onClick={onClose} className="modal-close-icon">✕</button>
        </div>

        {errorMsg && (
          <div className="payment-alert-error">
            <span>{errorMsg}</span>
          </div>
        )}

        {/* If payment completed: Show Official Receipt */}
        {completedPayment ? (
          <div className="receipt-view-pane">
            <div className="receipt-success-badge">
              <CheckCircle2 size={56} color="#00f5d4" />
              <h4>Deposit Received & Verified!</h4>
              <p>Your website project has been officially queued for development.</p>
            </div>

            <div className="official-receipt-box">
              <div className="receipt-row-split">
                <div>
                  <span className="receipt-label">Receipt Number</span>
                  <strong className="receipt-highlight">{completedPayment._id || completedPayment.id}</strong>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="receipt-label">Date & Time</span>
                  <strong>{new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</strong>
                </div>
              </div>

              <div className="receipt-divider" />

              <div className="receipt-details-list">
                <div className="receipt-detail-item">
                  <span>Requirement ID:</span>
                  <strong>{paymentInfo.requirement_id}</strong>
                </div>
                <div className="receipt-detail-item">
                  <span>Business Name:</span>
                  <strong>{paymentInfo.business_name}</strong>
                </div>
                <div className="receipt-detail-item">
                  <span>Website Package:</span>
                  <strong>{paymentInfo.package_title}</strong>
                </div>
                <div className="receipt-detail-item">
                  <span>Payment Method:</span>
                  <strong>{completedPayment.payment_method}</strong>
                </div>
                <div className="receipt-detail-item">
                  <span>Transaction Reference:</span>
                  <code className="receipt-txn-code">{completedPayment.transaction_ref}</code>
                </div>
              </div>

              <div className="receipt-total-banner">
                <span>Amount Paid Today:</span>
                <span className="receipt-amount-display">₹{completedPayment.amount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="receipt-actions">
              <button onClick={() => window.print()} className="btn-outline-pill">
                <Printer size={16} /> Print Receipt
              </button>
              <button onClick={onClose} className="btn-purple-pill">
                <span>View Project on Dashboard</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* Payment Flow */
          <div className="payment-form-body">
            {/* Amount Summary Strip */}
            <div className="payment-summary-strip">
              <div>
                <span className="strip-title">{paymentInfo?.business_name || 'Website Project'}</span>
                <p className="strip-subtitle">{paymentInfo?.package_title} • Ref: {paymentInfo?.requirement_id}</p>
              </div>
              <div className="strip-amount-wrap">
                <span className="strip-label">Deposit Due Now:</span>
                <span className="strip-amount">₹{(paymentInfo?.deposit_amount || 0).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="payment-tabs-bar">
              <button 
                type="button"
                className={`pay-tab-btn ${method === 'upi' ? 'active' : ''}`}
                onClick={() => setMethod('upi')}
              >
                <QrCode size={16} />
                <span>UPI / QR</span>
              </button>

              <button 
                type="button"
                className={`pay-tab-btn ${method === 'card' ? 'active' : ''}`}
                onClick={() => setMethod('card')}
              >
                <CreditCard size={16} />
                <span>Debit / Credit Card</span>
              </button>

              <button 
                type="button"
                className={`pay-tab-btn ${method === 'netbanking' ? 'active' : ''}`}
                onClick={() => setMethod('netbanking')}
              >
                <Building2 size={16} />
                <span>Net Banking</span>
              </button>
            </div>

            {/* Tab 1: UPI & QR Code */}
            {method === 'upi' && (
              <div className="tab-pane-upi">
                <div className="upi-qr-display">
                  {/* Generated QR visual */}
                  <div className="qr-code-box">
                    <svg viewBox="0 0 100 100" width="130" height="130" className="svg-qr">
                      {/* Stylized QR Code Pattern */}
                      <rect width="100" height="100" fill="#ffffff" rx="6" />
                      {/* Top-Left Finder */}
                      <rect x="10" y="10" width="24" height="24" fill="#0d0714" rx="2" />
                      <rect x="14" y="14" width="16" height="16" fill="#ffffff" />
                      <rect x="18" y="18" width="8" height="8" fill="#7b2cbf" />
                      {/* Top-Right Finder */}
                      <rect x="66" y="10" width="24" height="24" fill="#0d0714" rx="2" />
                      <rect x="70" y="14" width="16" height="16" fill="#ffffff" />
                      <rect x="74" y="18" width="8" height="8" fill="#7b2cbf" />
                      {/* Bottom-Left Finder */}
                      <rect x="10" y="66" width="24" height="24" fill="#0d0714" rx="2" />
                      <rect x="14" y="70" width="16" height="16" fill="#ffffff" />
                      <rect x="18" y="74" width="8" height="8" fill="#7b2cbf" />
                      {/* Data dots */}
                      <rect x="42" y="14" width="6" height="6" fill="#0d0714" />
                      <rect x="52" y="18" width="6" height="6" fill="#7b2cbf" />
                      <rect x="42" y="38" width="8" height="8" fill="#00f5d4" />
                      <rect x="24" y="44" width="6" height="6" fill="#0d0714" />
                      <rect x="70" y="44" width="8" height="8" fill="#7b2cbf" />
                      <rect x="52" y="60" width="6" height="6" fill="#0d0714" />
                      <rect x="74" y="66" width="6" height="6" fill="#7b2cbf" />
                      <rect x="42" y="76" width="8" height="8" fill="#0d0714" />
                      <rect x="62" y="80" width="6" height="6" fill="#00f5d4" />
                    </svg>
                    <span className="qr-scan-hint">Scan with any UPI App</span>
                  </div>

                  <div className="upi-details-col">
                    <span className="upi-vpa-label">Locality Business UPI VPA:</span>
                    <div className="upi-vpa-pill">
                      <code>{upiId}</code>
                      <button onClick={copyUpi} className="btn-copy-upi" title="Copy UPI ID">
                        {copiedUpi ? <Check size={14} color="#00f5d4" /> : <Copy size={14} />}
                      </button>
                    </div>

                    <div className="supported-upi-apps">
                      <span>Supported:</span>
                      <div className="app-badges">
                        <span className="app-tag">GPay</span>
                        <span className="app-tag">PhonePe</span>
                        <span className="app-tag">Paytm</span>
                        <span className="app-tag">BHIM</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleExecutePayment('UPI')}
                  disabled={processing}
                  className="btn-pay-action-full"
                >
                  <Lock size={16} />
                  <span>{processing ? 'Verifying UPI Payment...' : `Simulate Instant UPI Verification (₹${paymentInfo?.deposit_amount?.toLocaleString('en-IN')})`}</span>
                </button>
              </div>
            )}

            {/* Tab 2: Credit / Debit Card */}
            {method === 'card' && (
              <div className="tab-pane-card">
                <div className="card-mock-visual">
                  <div className="card-top-row">
                    <span className="card-chip" />
                    <span className="card-brand">VISA / RuPay</span>
                  </div>
                  <div className="card-number-display">{cardNumber}</div>
                  <div className="card-bottom-row">
                    <div>
                      <span className="label">CARD HOLDER</span>
                      <span className="val">{cardName}</span>
                    </div>
                    <div>
                      <span className="label">EXPIRES</span>
                      <span className="val">{cardExpiry}</span>
                    </div>
                  </div>
                </div>

                <div className="card-inputs-grid">
                  <div className="form-group full-width">
                    <label>Cardholder Name</label>
                    <input 
                      type="text" 
                      value={cardName} 
                      onChange={(e) => setCardName(e.target.value)} 
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      value={cardNumber} 
                      onChange={(e) => setCardNumber(e.target.value)} 
                    />
                  </div>
                  <div className="form-group">
                    <label>Expiry (MM/YY)</label>
                    <input 
                      type="text" 
                      value={cardExpiry} 
                      onChange={(e) => setCardExpiry(e.target.value)} 
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV / CVC</label>
                    <input 
                      type="password" 
                      value={cardCvv} 
                      onChange={(e) => setCardCvv(e.target.value)} 
                      maxLength={4}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => handleExecutePayment('CARD')}
                  disabled={processing}
                  className="btn-pay-action-full"
                >
                  <Lock size={16} />
                  <span>{processing ? 'Processing Card...' : `Pay ₹${paymentInfo?.deposit_amount?.toLocaleString('en-IN')} Securely`}</span>
                </button>
              </div>
            )}

            {/* Tab 3: Net Banking */}
            {method === 'netbanking' && (
              <div className="tab-pane-netbanking">
                <div className="bank-selection-grid">
                  {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map((b) => (
                    <button 
                      key={b}
                      type="button" 
                      className="bank-card-item"
                      onClick={() => handleExecutePayment(`NETBANKING (${b})`)}
                    >
                      <Building2 size={20} color="#c084fc" />
                      <span>{b}</span>
                    </button>
                  ))}
                </div>

                <p className="bank-help-note">
                  Clicking your bank initiates a secure 2-factor authenticated milestone transfer.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

