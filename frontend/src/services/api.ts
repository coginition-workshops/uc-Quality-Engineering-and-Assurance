import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Loan types
export interface Loan {
  id: string;
  applicantId: string;
  applicantName: string;
  loanType: 'personal' | 'home' | 'auto';
  amount: number;
  termMonths: number;
  interestRate: number;
  purpose?: string;
  status: 'submitted' | 'under_review' | 'credit_check' | 'approved' | 'rejected' | 'disbursed';
  assignedOfficerId?: string;
  assignedOfficerName?: string;
  creditScore?: number;
  monthlyIncome?: number;
  employmentStatus?: string;
  employerName?: string;
  rejectionReason?: string;
  approvalNotes?: string;
  disbursementDate?: string;
  createdAt: string;
  updatedAt: string;
  statusHistory?: StatusHistory[];
}

export interface StatusHistory {
  id: string;
  previousStatus?: string;
  newStatus: string;
  changedBy: string;
  notes?: string;
  createdAt: string;
}

export interface LoanStats {
  total: number;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
  totalAmount: number;
  approvedAmount: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'applicant' | 'loan_officer' | 'admin';
  phone?: string;
  address?: string;
  createdAt: string;
}

// Loan API
export const loanApi = {
  getAll: () => api.get<Loan[]>('/loans'),
  getById: (id: string) => api.get<Loan>(`/loans/${id}`),
  create: (data: {
    loanType: string;
    amount: number;
    termMonths: number;
    purpose?: string;
    monthlyIncome?: number;
    employmentStatus?: string;
    employerName?: string;
  }) => api.post('/loans', data),
  updateStatus: (id: string, data: {
    status: string;
    notes?: string;
    rejectionReason?: string;
    creditScore?: number;
  }) => api.put(`/loans/${id}/status`, data),
  assign: (id: string, officerId: string) => api.put(`/loans/${id}/assign`, { officerId }),
  getStats: () => api.get<LoanStats>('/loans/stats/summary'),
};

// User API
export const userApi = {
  getAll: () => api.get<User[]>('/users'),
  getOfficers: () => api.get<User[]>('/users/officers'),
  getById: (id: string) => api.get<User>(`/users/${id}`),
  create: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: string;
    phone?: string;
    address?: string;
  }) => api.post('/users', data),
  updateRole: (id: string, role: string) => api.put(`/users/${id}/role`, { role }),
  delete: (id: string) => api.delete(`/users/${id}`),
};

export default api;
