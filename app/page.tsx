'use client';

import { useState, useEffect, useMemo } from 'react';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import SummaryChart from '@/components/SummaryChart';
import FilterBar from '@/components/FilterBar';
import StatsBar from '@/components/StatsBar';
import { Expense, FilterState, ChartData } from '@/types';
import { getExpenses, addExpense, updateExpense, deleteExpense } from '@/lib/storage';

/**
 * Main page component - manages all state and orchestrates child components
 * Uses localStorage for data persistence
 */
export default function HomePage() {
  // Core expense data
  const [expenses, setExpenses] = useState<Expense[]>([]);
  
  // Editing state - tracks which expense is being edited
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  
  // Filter state for list and chart
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    startDate: '',
    endDate: '',
  });

  /**
   * Load expenses from localStorage on mount
   * Only runs once when component first renders
   */
  useEffect(() => {
    const loadedExpenses = getExpenses();
    setExpenses(loadedExpenses);
  }, []);

  /**
   * Filters expenses based on current filter state
   * Memoized to avoid unnecessary recalculations
   */
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      // Category filter
      if (filters.category !== 'All' && expense.category !== filters.category) {
        return false;
      }

      // Start date filter
      if (filters.startDate && expense.date < filters.startDate) {
        return false;
      }

      // End date filter
      if (filters.endDate && expense.date > filters.endDate) {
        return false;
      }

      return true;
    });
  }, [expenses, filters]);

  /**
   * Sorts filtered expenses by date (most recent first)
   * Memoized for performance
   */
  const sortedExpenses = useMemo(() => {
    return [...filteredExpenses].sort((a, b) => {
      // Sort by date first (most recent first)
      if (a.date !== b.date) {
        return b.date.localeCompare(a.date);
      }
      // If dates are equal, sort by creation time (most recent first)
      return b.createdAt - a.createdAt;
    });
  }, [filteredExpenses]);

  /**
   * Calculates total spending across filtered expenses
   */
  const totalAmount = useMemo(() => {
    return filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [filteredExpenses]);

  /**
   * Prepares chart data - groups expenses by category
   * Only includes categories that have expenses
   */
  const chartData = useMemo((): ChartData[] => {
    const categoryTotals: Record<string, number> = {};

    filteredExpenses.forEach((expense) => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });

    // Convert to array format expected by Recharts
    return Object.entries(categoryTotals).map(([category, total]) => ({
      category,
      total,
    }));
  }, [filteredExpenses]);

  /**
   * Handles form submission for new expenses
   * Adds to localStorage and updates state
   */
  const handleAddExpense = (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    addExpense(expenseData);
    setExpenses(getExpenses()); // Reload from storage
  };

  /**
   * Handles form submission for editing existing expenses
   * Updates in localStorage and state
   */
  const handleUpdateExpense = (expenseData: Omit<Expense, 'id' | 'createdAt'>) => {
    if (editingExpense) {
      const updated: Expense = {
        ...expenseData,
        id: editingExpense.id,
        createdAt: editingExpense.createdAt, // Keep original timestamp
      };
      updateExpense(updated);
      setExpenses(getExpenses());
      setEditingExpense(null); // Exit edit mode
    }
  };

  /**
   * Initiates edit mode for an expense
   * Scrolls form into view for better UX
   */
  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    // Scroll to top where the form is
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Deletes an expense from storage and state
   */
  const handleDeleteExpense = (id: string) => {
    deleteExpense(id);
    setExpenses(getExpenses());
    
    // If we were editing this expense, exit edit mode
    if (editingExpense?.id === id) {
      setEditingExpense(null);
    }
  };

  /**
   * Exits edit mode without saving
   */
  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Personal Expense Tracker</h1>
          <p className="text-slate-600">Track your spending and stay on budget</p>
        </div>

        {/* Add/Edit Expense Form */}
        <ExpenseForm
          onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
          editingExpense={editingExpense}
          onCancelEdit={handleCancelEdit}
        />

        {/* Summary Statistics */}
        <StatsBar totalAmount={totalAmount} expenseCount={filteredExpenses.length} />

        {/* Filters */}
        <FilterBar filters={filters} onFilterChange={setFilters} />

        {/* Category Breakdown Chart */}
        <div className="mb-6">
          <SummaryChart data={chartData} />
        </div>

        {/* Expense List */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">
            Your Expenses {filteredExpenses.length > 0 && `(${filteredExpenses.length})`}
          </h2>
          <ExpenseList
            expenses={sortedExpenses}
            onEdit={handleEditExpense}
            onDelete={handleDeleteExpense}
          />
        </div>
      </div>
    </main>
  );
}
