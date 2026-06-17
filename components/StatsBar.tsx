'use client';

interface StatsBarProps {
  totalAmount: number;
  expenseCount: number;
}

/**
 * Displays summary statistics about expenses
 * Shows total spending and number of expenses
 */
const StatsBar: React.FC<StatsBarProps> = ({ totalAmount, expenseCount }) => {
  /**
   * Formats amount with thousand separators
   */
  const formatAmount = (amount: number): string => {
    return amount.toLocaleString('en-PK', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="bg-gradient-to-r from-brand-green to-green-600 rounded-lg shadow-lg p-6 mb-6 text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Amount */}
        <div className="text-center md:text-left">
          <p className="text-green-100 text-sm font-medium mb-1">Total Spent</p>
          <p className="text-4xl font-bold">PKR {formatAmount(totalAmount)}</p>
        </div>

        {/* Expense Count */}
        <div className="text-center md:text-right">
          <p className="text-green-100 text-sm font-medium mb-1">Total Expenses</p>
          <p className="text-4xl font-bold">{expenseCount}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
