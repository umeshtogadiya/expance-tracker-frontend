// Base API Response
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// Error Response
export interface ApiError {
  data?: {
    message?: string;
    error?: string;
  };
  status?: number;
  message?: string;
}

// Auth Types
export interface User {
  _id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  currency: string;
  language: string;
  notifications: boolean;
}

export interface AuthData {
  user: User;
  token: string;
  refreshToken?: string;
}

// Account Types
export interface Account {
  _id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  balance: number;
  currency: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Transaction Types
export interface Transaction {
  _id: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  date: string;
  accountId: string;
  merchantId?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// Budget Types
export interface Budget {
  _id: string;
  name: string;
  amount: number;
  spent: number;
  category: string;
  period: 'monthly' | 'weekly' | 'yearly';
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Goal Types
export interface Goal {
  _id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  status: 'active' | 'completed' | 'paused';
  category: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

// Bill Types
export interface Bill {
  _id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid' | 'overdue';
  category: string;
  isRecurring: boolean;
  frequency?: 'monthly' | 'weekly' | 'yearly';
  createdAt: string;
  updatedAt: string;
}

// Loan Types
export interface Loan {
  _id: string;
  name: string;
  principal: number;
  remainingAmount: number;
  interestRate: number;
  term: number;
  monthlyPayment: number;
  status: 'active' | 'closed';
  startDate: string;
  createdAt: string;
  updatedAt: string;
}

// Savings Types
export interface Savings {
  _id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  interestRate?: number;
  status: 'active' | 'completed';
  targetDate?: string;
  createdAt: string;
  updatedAt: string;
}

// Merchant Types
export interface Merchant {
  _id: string;
  name: string;
  category: string;
  isFavorite: boolean;
  totalTransactions: number;
  totalSpent: number;
  createdAt: string;
  updatedAt: string;
}

// Category Types
export interface Category {
  _id: string;
  name: string;
  type: 'income' | 'expense';
  color: string;
  icon?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Notification Types
export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

// Recurring Transaction Types
export interface RecurringTransaction {
  _id: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  nextDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Reimbursement Types
export interface Reimbursement {
  _id: string;
  amount: number;
  description: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  submittedDate?: string;
  approvedDate?: string;
  receipts?: string[];
  createdAt: string;
  updatedAt: string;
}