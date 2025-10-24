import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000/api/",
  // If your Django API is at a different host or port, change this.
});

// Attach access token automatically if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const AuthAPI = {
  // Login expects { username, password } — backend LoginView returns access+refresh+role+...
  login: ({ username, password }) => api.post("users/token/", { username, password }),
  // register accepts FormData (for photo) or plain JSON
  register: (data) => {
    if (data instanceof FormData) {
      return api.post("users/register/", data, { headers: { "Content-Type": "multipart/form-data" } });
    }
    return api.post("users/register/", data);
  },
  me: () => api.get("users/me/"),
};

// Public
export const PublicAPI = {
  notices: () => api.get("public/notices/"),
  noticeDetail: (id) => api.get(`public/notices/${id}/`),
  provost: () => api.get("public/provost/"),
  employees: () => api.get("public/employees/"),
  gallery: () => api.get("public/gallery/"),
};

// Student
export const StudentAPI = {
  profile: () => api.get("student/profile/"),
  bills: () => api.get("student/bills/"),
  payments: () => api.get("student/payments/"), // for PaymentHistory
  payBill: (billId, gateway = "ssl") =>
    api.post(`payments/pay/${billId}/`, { gateway }),
  complaints: () => api.get("student/complaints/"),
  createComplaint: (data) => api.post("student/complaints/", data),
};


// Warden
export const WardenAPI = {
  students: (params) => api.get("warden/students/", { params }),
  approve: (studentId) => api.post(`warden/students/${studentId}/approve/`),
  remove: (studentId) => api.delete(`warden/students/${studentId}/`),
  addStudent: (data) => api.post("warden/students/add/", data),
  transactions: (params) => api.get("warden/transactions/", { params }),
  supplies: () => api.get("warden/supplies/"),
  addSupply: (data) => api.post("warden/supplies/", data),
  useSupply: (id, data) => api.post(`warden/supplies/${id}/use/`, data),
  complaints: () => api.get("warden/complaints/"),
  resolveComplaint: (id) => api.post(`warden/complaints/${id}/resolve/`),
  notices: () => api.get("warden/notices/"),
  addNotice: (formData) => api.post("warden/notices/", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  deleteNotice: (id) => api.delete(`warden/notices/${id}/`),
};

// Payments (gateway)
export const PaymentAPI = {
  // IMPORTANT: this matches your backend payments/urls.py:
  // path("pay/<int:bill_id>/", InitiatePaymentView.as_view())
  initiate: (billId, gateway = "ssl") => api.post(`payments/pay/${billId}/`, { gateway }),
  // Warden view for all transactions
  wardenTransactions: () => api.get("payments/warden/transactions/"),
};

export default api;
