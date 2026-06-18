# Personal Expense Tracker

A clean, professional single-page application for tracking personal expenses built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

✅ **Add & Edit Expenses** - Simple form with validation for title, amount, category, date, and optional notes  
✅ **Expense List** - Responsive card grid showing all expenses, sorted by most recent  
✅ **Delete with Confirmation** - Prevents accidental deletions  
✅ **Category Breakdown** - Visual bar chart showing spending by category  
✅ **Filter by Category** - View expenses from specific categories  
✅ **Filter by Date Range** - Filter expenses between start and end dates  
✅ **Total Statistics** - See total amount spent and number of expenses  
✅ **localStorage Persistence** - All data saved locally in your browser  
✅ **Responsive Design** - Works beautifully on mobile and desktop  


## 📸 Outputs

<p align="center">
  <img src="https://github.com/user-attachments/assets/89c1d41d-fdb9-4c14-b35a-fc00865d2f67" alt="Example 1" width="48%"/>
  <img src="https://github.com/user-attachments/assets/8357be03-6613-4c5c-aaca-b3d8b4a80352" alt="Example 2" width="48%"/>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/ca4db58f-ebdc-4341-a3ab-406d8f0c35a0" alt="Example 3" width="48%"/>
  <img src="https://github.com/user-attachments/assets/501ebc1b-04e1-4698-8022-0ef0484e41be" alt="Example 4" width="48%"/>
</p>




## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Beautiful charts
- **localStorage** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── page.tsx          # Main page with state management
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── ExpenseForm.tsx   # Add/edit expense form
│   ├── ExpenseCard.tsx   # Single expense display
│   ├── ExpenseList.tsx   # Expense grid
│   ├── SummaryChart.tsx  # Category breakdown chart
│   ├── FilterBar.tsx     # Category and date filters
│   └── StatsBar.tsx      # Total spending statistics
├── lib/
│   └── storage.ts        # localStorage helper functions
├── types/
│   └── index.ts          # TypeScript interfaces
└── package.json
```

## Usage

### Adding an Expense

1. Fill in the form at the top:
   - **Title**: Name of the expense (e.g., "Grocery shopping")
   - **Amount**: Cost in PKR (positive numbers only)
   - **Category**: Select from 8 categories
   - **Date**: Date of expense
   - **Notes**: Optional additional details

2. Click "Add Expense" - form resets automatically

### Editing an Expense

1. Click the "Edit" button on any expense card
2. Form pre-fills with existing data
3. Make changes and click "Update Expense"
4. Click "Cancel" to exit edit mode without saving

### Deleting an Expense

1. Click the "Delete" button on any expense card
2. Confirm deletion in the popup dialog

### Filtering Expenses

1. Use the filter bar to:
   - Select a specific category (or "All Categories")
   - Set a start date
   - Set an end date
2. Filters apply to both the list and the chart
3. Click "Clear Filters" to reset

## Categories

- 🍔 Food
- 🚗 Transport
- 💡 Utilities
- 🏥 Health
- 🎮 Entertainment
- 🛍️ Shopping
- 📚 Education
- 📦 Other

## Data Storage

All expenses are stored in your browser's localStorage. Data persists across sessions but is specific to:
- The browser you're using
- The device you're on

**Note**: Clearing browser data will delete all expenses.

## Color Scheme

- Brand Green: `#16a34a` (Innovaxel green)
- Background: White and light slate
- Text: Slate gray shades
- Category badges: Color-coded for easy recognition

## Browser Support

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License

MIT

## Author

Built with ❤️ as a frontend development project
