# Quick Start Guide

Get your Personal Expense Tracker running in 3 steps:

## Step 1: Install Dependencies

```bash
npm install
```

This installs Next.js, React, TypeScript, Tailwind CSS, and Recharts.

## Step 2: Start Development Server

```bash
npm run dev
```

The app will open at http://localhost:3000

## Step 3: Start Tracking!

1. **Add your first expense** using the form at the top
2. **View the chart** to see category breakdown
3. **Filter expenses** by category or date range
4. **Edit or delete** expenses using the card buttons

## Code Overview

### Main Components

- **page.tsx** - State management hub, coordinates all components
- **ExpenseForm.tsx** - Handles adding and editing with validation
- **ExpenseCard.tsx** - Displays individual expense with actions
- **SummaryChart.tsx** - Recharts bar chart for visual breakdown
- **FilterBar.tsx** - Category and date range filters
- **StatsBar.tsx** - Shows total spent and expense count

### Data Flow

1. User submits form → `handleAddExpense`
2. Data saved to localStorage → `addExpense()`
3. State updates → React re-renders
4. Components receive fresh data via props

### Storage Layer

All localStorage operations are in `lib/storage.ts`:
- `getExpenses()` - Load all expenses
- `addExpense()` - Add new expense with auto ID
- `updateExpense()` - Update existing expense
- `deleteExpense()` - Remove expense by ID

### TypeScript Types

Defined in `types/index.ts`:
- `Expense` - Core data structure
- `Category` - Available categories
- `FilterState` - Filter configuration
- `ChartData` - Recharts data format

## Key Features Explained

### Form Validation
- All fields except Notes are required
- Amount must be positive number
- Inline error messages below each field
- Errors clear when user fixes the input

### Edit Mode
- Click "Edit" on any card
- Form pre-fills with existing data
- "Update" button replaces "Add"
- "Cancel" button exits edit mode
- Smooth scroll to form for better UX

### Filtering
- Filters affect both list AND chart
- Multiple filters combine (AND logic)
- "Clear Filters" resets all at once
- Filter state is separate from main data

### Sorting
- Always sorted by date (newest first)
- If dates match, uses creation timestamp
- Ensures consistent, predictable order

## Customization Ideas

Want to extend the app? Here are some ideas:

1. **Add more categories** - Edit `CATEGORIES` in `types/index.ts`
2. **Change currency** - Replace "PKR" in format functions
3. **Add budgets** - Track spending limits per category
4. **Export data** - Add CSV/PDF export buttons
5. **Dark mode** - Add theme toggle with Tailwind dark classes
6. **Monthly view** - Group expenses by month

## Troubleshooting

### Port already in use?
```bash
npm run dev -- -p 3001
```

### Build fails?
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Data not persisting?
Check browser settings - localStorage might be disabled or in incognito mode

## Development Tips

- Use React DevTools to inspect component state
- Check browser console for localStorage data
- Use `npm run lint` to check code style
- Hot reload works - just save and see changes

Happy coding! 🚀
