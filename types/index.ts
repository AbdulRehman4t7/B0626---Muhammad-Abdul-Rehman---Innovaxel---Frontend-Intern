// Core expense data structure
export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string; // Format: YYYY-MM-DD
  notes: string;
  createdAt: number; // Timestamp for sorting
}

// Available expense categories
export type Category =
  | 'Food'
  | 'Transport'
  | 'Utilities'
  | 'Health'
  | 'Entertainment'
  | 'Shopping'
  | 'Education'
  | 'Other';

// All categories as a constant array for dropdown options
export const CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Utilities',
  'Health',
  'Entertainment',
  'Shopping',
  'Education',
  'Other',
];

// Form validation error structure
export interface FormErrors {
  title?: string;
  amount?: string;
  category?: string;
  date?: string;
}

// Filter state for expense list
export interface FilterState {
  category: Category | 'All';
  startDate: string;
  endDate: string;
}

// Chart data structure for Recharts
export interface ChartData {
  category: string;
  total: number;
}
