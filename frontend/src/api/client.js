// API Client for Soft-Growth Backend
const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const BASE_URL = `${API_ORIGIN}/api`;

export const apiClient = {
  getHeaders() {
    const token = localStorage.getItem('sg_auth_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  },

  async request(endpoint, options = {}) {
    const url = `${BASE_URL}${endpoint}`;
    const headers = { ...this.getHeaders(), ...(options.headers || {}) };

    try {
      const res = await fetch(url, { ...options, headers });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }
      return data;
    } catch (err) {
      console.error(`API Error on [${endpoint}]:`, err);
      throw err;
    }
  },

  // Health
  checkHealth() {
    return this.request('/health');
  },

  // Auth
  login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  getMe() {
    return this.request('/auth/me');
  },

  // Packages & Services
  getPackages() {
    return this.request('/packages');
  },

  getServices() {
    return this.request('/services');
  },

  // Requirements
  submitRequirement(reqData) {
    return this.request('/requirements', {
      method: 'POST',
      body: JSON.stringify(reqData)
    });
  },

  getRequirements() {
    return this.request('/requirements');
  },

  getRequirementDetail(id) {
    return this.request(`/requirements/${id}`);
  },

  updateRequirementStatus(id, status, adminNotes = '') {
    return this.request(`/requirements/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, admin_notes: adminNotes })
    });
  },

  // Payments
  processPayment(paymentData) {
    return this.request('/payments', {
      method: 'POST',
      body: JSON.stringify(paymentData)
    });
  },

  getPayments() {
    return this.request('/payments');
  },

  getReceipt(paymentId) {
    return this.request(`/payments/receipt/${paymentId}`);
  },

  // Admin Stats
  getAdminStats() {
    return this.request('/admin/stats');
  },

  // Contact
  sendContact(messageData) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(messageData)
    });
  }
};

