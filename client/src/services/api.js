const API_BASE = '/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('exim_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

const handleResponse = async (res) => {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
};

export const api = {
  // Auth - Sends userId, username, email, and password
  async login(userId, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        userId: userId,
        username: userId,
        email: userId,
        loginId: userId,
        password: password 
      })
    });
    return handleResponse(res);
  },

  async register(userData) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return handleResponse(res);
  },

  async getMe() {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  // Compliance
  async checkCompliance(payload) {
    const res = await fetch(`${API_BASE}/compliance/check`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    return handleResponse(res);
  },

  async getRules() {
    const res = await fetch(`${API_BASE}/compliance/rules`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  // EXIM Master Guides
  async getGuides() {
    const res = await fetch(`${API_BASE}/guides`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  // Trades
  async getTrades(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/trades${query ? `?${query}` : ''}`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  async createTrade(tradeData) {
    const res = await fetch(`${API_BASE}/trades`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(tradeData)
    });
    return handleResponse(res);
  },

  async inquireTrade(tradeId, inquiryData) {
    const res = await fetch(`${API_BASE}/trades/${tradeId}/inquire`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(inquiryData)
    });
    return handleResponse(res);
  },

  async getMyDashboard() {
    const res = await fetch(`${API_BASE}/trades/my/dashboard`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  // Admin Specific Endpoints (For Aditya)
  async getAdminUsers() {
    const res = await fetch(`${API_BASE}/admin/users`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  async getAdminTrades() {
    const res = await fetch(`${API_BASE}/admin/trades`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  async getAdminInquiries() {
    const res = await fetch(`${API_BASE}/admin/inquiries`, {
      headers: getAuthHeaders()
    });
    return handleResponse(res);
  },

  async updateTradeStatus(id, status) {
    const res = await fetch(`${API_BASE}/admin/trades/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    return handleResponse(res);
  },

  async updateInquiryStatus(id, status) {
    const res = await fetch(`${API_BASE}/admin/inquiries/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    return handleResponse(res);
  }
};
