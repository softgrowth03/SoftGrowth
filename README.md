# Soft-Growth — Freelance Web Studio Website

## Production deployment

### Vercel (frontend)

Import this repository into Vercel and keep the project root at the repository root. The root `vercel.json` installs and builds `frontend/`, publishes `frontend/dist`, and sends client-side routes to the SPA entry point. Set `VITE_API_BASE_URL` to the public URL of the deployed Flask API (for example, `https://your-api.onrender.com`) in the Vercel project's environment variables, then redeploy. Leave it unset for local development, where Vite proxies `/api` to Flask on port 5000.

### Render (frontend and API)

Create a Render Blueprint from this repository using `render.yaml`. It defines a static frontend and a Gunicorn-hosted Flask API. Set `MONGODB_URI` on the `soft-growth-api` service to a persistent MongoDB connection string before using accounts, requirements, or payments; the bundled JSON fallback is suitable only for local development because hosted filesystems are ephemeral. If Render assigns a different public API hostname, update `VITE_API_BASE_URL` on the frontend service to that URL and redeploy it.

A full-stack freelancing web platform crafted for local businesses in our locality to browse packages, explore services, submit custom website requirements, and pay upfront milestone fees. Designed with a dark cosmic & neon purple aesthetic inspired by the provided "Twelve pt" reference layout, with 100% mobile and desktop responsive design.

---

## 🏗️ 2-Folder Architecture

```
SG-SoftGrowth/
├── frontend/                     # React + CSS + JS (Vite)
│   ├── public/                   # Public assets & SVG Logos
│   │   ├── soft-growth-logo.svg
│   │   └── soft-growth-logo-neon.svg
│   ├── src/
│   │   ├── api/client.js         # API Client for Flask endpoints
│   │   ├── context/AuthContext.js# User & Admin Auth State
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Sticky navigation & responsive mobile drawer
│   │   │   ├── Hero.jsx          # "We — Implement Your Idea —" layout
│   │   │   ├── WorkPortfolio.jsx # "Our Latest Work" with category filters
│   │   │   ├── Services.jsx      # Geometric design service cards
│   │   │   ├── Packages.jsx      # Company packages with pricing & features
│   │   │   ├── RequirementWizard.jsx # Multi-step project requirement onboarding
│   │   │   ├── PaymentModal.jsx  # UPI QR, Card, Net Banking & Demo instant pay
│   │   │   ├── TeamSection.jsx   # "Meet Our Creative Team"
│   │   │   ├── Testimonials.jsx  # Local client reviews & star ratings
│   │   │   ├── FAQSection.jsx    # "Still Have Questions?" & FAQ accordion
│   │   │   ├── Footer.jsx        # Locality address & contact details
│   │   │   ├── AuthModal.jsx     # User & Admin Login/Register with 1-click demo
│   │   │   ├── AdminDashboard.jsx# Admin operations, status updates & metrics
│   │   │   ├── UserDashboard.jsx # Client project timeline & invoice receipts
│   │   │   └── Logo.jsx          # Glowing SVG brand logo
│   │   ├── App.jsx
│   │   ├── App.css               # Dark & Neon glassmorphic design system
│   │   ├── index.css             # Resets & typography variables
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── backend/                      # Python Flask + MongoDB
    ├── app.py                    # Flask API Server with CORS
    ├── config.py                 # Configuration settings
    ├── database.py               # Dual-Mode PyMongo & Fallback Database Manager
    ├── requirements.txt          # Python dependencies
    ├── test_api.py               # Automated test suite
    ├── data/
    │   └── db.json               # Auto-persisted local storage
    └── routes/
        ├── auth.py               # Registration, Login, Token validation
        ├── packages.py           # Packages & Services endpoints
        ├── requirements.py       # Submit & manage website requirements
        ├── payments.py           # Upfront deposit & milestone transactions
        └── admin.py              # Business analytics & stats
```

---

## 🚀 Quick Start Guide

### 1. Start the Flask Backend (Port 5000)
```powershell
cd backend
python app.py
```
> **Database**: The backend automatically connects to MongoDB via `pymongo` (`mongodb://localhost:27017/softgrowth`). If MongoDB service is offline or not installed, it seamlessly operates using local JSON persistence (`backend/data/db.json`), ensuring zero-friction setup!

### 2. Start the React Frontend (Port 3000)
```powershell
cd frontend
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🔑 Login Credentials

The application includes convenient 1-Click Fast Login buttons on the Auth Modal, or you can sign in manually:

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@softgrowth.com` | `admin123` | Full Admin Portal, Requirement Reviews, Status Changers, Revenue Stats |
| **Client** | `client@demo.com` | `client123` | Client Dashboard, Milestone Tracker, Payment Receipts |

---

## ✨ Key Features & Design Highlights

1. **Dark & Neon Purple Aesthetics**:
   - Deep background (`#0d0714` to `#160824`) with ambient radial violet glows and subtle isometric grid lines.
   - Glassmorphic card surfaces (`backdrop-filter: blur(16px)`), neon cyan (`#00f5d4`) and electric purple highlights.
   - Enhanced SVG neon logo (`soft-growth-logo-neon.svg`) crafted to harmonize with the Twelve pt reference design while honoring the original `soft-growth-logo.svg`.

2. **Packages & Services**:
   - Starter Local Presence (₹6,999)
   - Growth Business Pro (₹14,999 - Most Popular in Locality)
   - E-Commerce & Online Store (₹24,999)
   - Custom Web App & Enterprise Architecture (₹39,999)
   - Each package displays timeline, checklist, and upfront 30% deposit calculation.

3. **Requirement Submission & Fee Payment Wizard**:
   - **Step 1**: Package selection
   - **Step 2**: Business profile & locality details (Area/Sector, Category, WhatsApp/Phone)
   - **Step 3**: Website specifications (Pages needed, feature checkboxes, target deadline, design brief, reference URLs)
   - **Step 4**: Transparent fee breakdown (Total project fee and 30% upfront deposit)
   - **Payment Modal**: Interactive checkout supporting **UPI / QR Code** (with scannable QR and copyable UPI VPA), **Credit/Debit Card** mock visual, **Net Banking**, and **1-Click Demo Instant Pay** with celebratory confetti and official printable receipt generation.

4. **100% Mobile & Desktop Responsive**:
   - Fluid grid layouts, touch-friendly buttons, hamburger navigation drawer on mobile screens.

