'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ChartData } from '@/types';

interface SummaryChartProps {
  data: ChartData[];
}

/**
 * Displays category-wise spending breakdown as a bar chart
 * Uses Recharts library for visualization
 */
const SummaryChart: React.FC<SummaryChartProps> = ({ data }) => {
  // Category-specific colors matching the ExpenseCard badges
  const categoryColors: Record<string, string> = {
    Food: '#f97316',
    Transport: '#3b82f6',
    Utilities: '#eab308',
    Health: '#ef4444',
    Entertainment: '#a855f7',
    Shopping: '#ec4899',
    Education: '#16a34a',
    Other: '#6b7280',
  };

  /**
   * Custom tooltip to show formatted amount
   */
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="font-semibold text-slate-800">{payload[0].payload.category}</p>
          <p className="text-brand-green font-bold">
            PKR {payload[0].value.toLocaleString('en-PK', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>
      );
    }
    return null;
  };

  // Show message if no data is available
  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-slate-500">No expense data to display</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Category Breakdown</h2>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="category"
            tick={{ fill: '#64748b', fontSize: 12 }}
            axisLine={{ stroke: '#cbd5e1' }}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 12 }}
            axisLine={{ stroke: '#cbd5e1' }}
            tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="total" radius={[8, 8, 0, 0]}>
            {/* Apply color to each bar based on category */}
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={categoryColors[entry.category] || '#6b7280'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SummaryChart;
