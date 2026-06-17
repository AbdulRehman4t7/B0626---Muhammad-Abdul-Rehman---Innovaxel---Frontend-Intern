'use client';

import { FilterState, Category, CATEGORIES } from '@/types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

/**
 * Filter controls for expense list
 * Allows filtering by category and date range
 */
const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  /**
   * Updates a single filter field
   */
  const updateFilter = (field: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [field]: value });
  };

  /**
   * Resets all filters to default values
   */
  const clearFilters = () => {
    onFilterChange({
      category: 'All',
      startDate: '',
      endDate: '',
    });
  };

  // Check if any filters are active
  const hasActiveFilters =
    filters.category !== 'All' || filters.startDate !== '' || filters.endDate !== '';

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-end">
        {/* Category Filter */}
        <div className="flex-1">
          <label htmlFor="filter-category" className="block text-sm font-medium text-slate-700 mb-1">
            Filter by Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => updateFilter('category', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Start Date Filter */}
        <div className="flex-1">
          <label htmlFor="filter-start-date" className="block text-sm font-medium text-slate-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            id="filter-start-date"
            value={filters.startDate}
            onChange={(e) => updateFilter('startDate', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green"
          />
        </div>

        {/* End Date Filter */}
        <div className="flex-1">
          <label htmlFor="filter-end-date" className="block text-sm font-medium text-slate-700 mb-1">
            End Date
          </label>
          <input
            type="date"
            id="filter-end-date"
            value={filters.endDate}
            onChange={(e) => updateFilter('endDate', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green"
          />
        </div>

        {/* Clear Filters Button */}
        <div>
          <button
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className={`px-5 py-2 rounded-md font-medium transition-colors ${
              hasActiveFilters
                ? 'bg-slate-700 text-white hover:bg-slate-800'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
