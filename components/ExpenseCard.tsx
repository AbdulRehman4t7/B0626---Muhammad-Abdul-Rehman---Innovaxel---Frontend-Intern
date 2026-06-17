'use client';

import { Expense } from '@/types';

interface ExpenseCardProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

/**
 * Displays a single expense as a card
 * Shows all expense details with edit and delete actions
 */
const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, onEdit, onDelete }) => {
  /**
   * Formats date from YYYY-MM-DD to a more readable format
   */
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString + 'T00:00:00'); // Add time to avoid timezone issues
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  /**
   * Formats amount with thousand separators and 2 decimal places
   */
  const formatAmount = (amount: number): string => {
    return amount.toLocaleString('en-PK', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  /**
   * Returns color class for category badge
   * Each category gets a distinct color for easy visual identification
   */
  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      Food: 'bg-orange-100 text-orange-700',
      Transport: 'bg-blue-100 text-blue-700',
      Utilities: 'bg-yellow-100 text-yellow-700',
      Health: 'bg-red-100 text-red-700',
      Entertainment: 'bg-purple-100 text-purple-700',
      Shopping: 'bg-pink-100 text-pink-700',
      Education: 'bg-green-100 text-green-700',
      Other: 'bg-gray-100 text-gray-700',
    };
    return colors[category] || colors.Other;
  };

  /**
   * Confirms deletion before removing expense
   * Prevents accidental deletions
   */
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${expense.title}"?`)) {
      onDelete(expense.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow duration-200 hover:scale-[1.02] transform transition-transform">
      {/* Header with title and amount */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-slate-800 flex-1 mr-2">{expense.title}</h3>
        <span className="text-xl font-bold text-brand-green whitespace-nowrap">
          PKR {formatAmount(expense.amount)}
        </span>
      </div>

      {/* Category badge and date */}
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(
            expense.category
          )}`}
        >
          {expense.category}
        </span>
        <span className="text-sm text-slate-500">{formatDate(expense.date)}</span>
      </div>

      {/* Notes section - only show if notes exist */}
      {expense.notes && (
        <p className="text-sm text-slate-600 mb-4 line-clamp-2" title={expense.notes}>
          {expense.notes}
        </p>
      )}

      {/* Action buttons */}
      <div className="flex gap-2 pt-3 border-t border-slate-100">
        <button
          onClick={() => onEdit(expense)}
          className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 rounded-md hover:bg-slate-200 transition-colors font-medium text-sm"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors font-medium text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseCard;
