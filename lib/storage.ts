import { Expense } from '@/types';

const STORAGE_KEY = 'expense-tracker-data';

/**
 * Reads all expenses from localStorage
 * Returns empty array if no data exists or parsing fails
 */
export const getExpenses = (): Expense[] => {
  // Only run in browser environment
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as Expense[];
  } catch (error) {
    console.error('Failed to load expenses from localStorage:', error);
    return [];
  }
};

/**
 * Saves the complete expenses array to localStorage
 * Overwrites existing data
 */
export const saveExpenses = (expenses: Expense[]): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Failed to save expenses to localStorage:', error);
  }
};

/**
 * Adds a new expense to the list
 * Generates a unique ID and timestamp automatically
 */
export const addExpense = (expense: Omit<Expense, 'id' | 'createdAt'>): void => {
  const expenses = getExpenses();
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  expenses.push(newExpense);
  saveExpenses(expenses);
};

/**
 * Updates an existing expense by ID
 * Keeps the original createdAt timestamp
 */
export const updateExpense = (updated: Expense): void => {
  const expenses = getExpenses();
  const index = expenses.findIndex((exp) => exp.id === updated.id);
  
  if (index !== -1) {
    // Preserve the original creation timestamp
    expenses[index] = { ...updated };
    saveExpenses(expenses);
  }
};

/**
 * Deletes an expense by ID
 * Returns true if deletion was successful
 */
export const deleteExpense = (id: string): boolean => {
  const expenses = getExpenses();
  const filtered = expenses.filter((exp) => exp.id !== id);
  
  // Check if anything was actually removed
  if (filtered.length < expenses.length) {
    saveExpenses(filtered);
    return true;
  }
  
  return false;
};
