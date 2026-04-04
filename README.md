# Finance Dashboard UI

Finance Dashboard UI is a frontend assignment project built with React and Vite. It presents a clean and responsive interface for viewing financial summaries, exploring transactions, understanding spending behavior, and demonstrating basic role-based UI interactions using mock data.

## Overview

This project was created for a Frontend Developer Intern assignment. The goal was to build a simple but polished finance dashboard that shows strong frontend fundamentals through layout, component design, state handling, responsive behavior, and attention to detail.

## Features

- Dashboard overview with summary cards for total balance, income, and expenses
- Time-based visualization for monthly balance trend
- Categorical visualization for expense breakdown by category
- Transactions section with search, filtering, and sorting
- Role-based UI with `Viewer` and `Admin` modes
- Admin-only transaction creation and editing
- Insights section with key financial observations
- Responsive design for desktop, tablet, and mobile screens
- Graceful empty states when no data matches the current view
- Theme toggle with local storage persistence
- Local storage support for transactions and selected role

## Role-Based Behavior

- `Viewer`: can view all dashboard data but cannot add or edit transactions
- `Admin`: can add new transactions and edit existing ones

## Insights Included

- Highest spending category
- Month-over-month spending comparison
- Average expense-based observation

## Tech Stack

- React
- Vite
- JavaScript
- CSS

## State Management

State is handled using React state and a reusable local storage hook.

- Transactions data
- Search and filter values
- Sorting state
- Selected role
- Theme preference
- Modal and edit state

## Project Architecture

The project follows a simple component-based frontend architecture with a clear separation between UI, data, reusable logic, and utility helpers.

### Architecture Layers

- `Presentation Layer`: reusable UI components responsible for layout, display, and interaction
- `State Layer`: application state handled in `App.jsx` using React hooks
- `Data Layer`: mock transaction data and role definitions stored in `src/data/mockData.js`
- `Utility Layer`: helper functions for formatting, aggregation, sorting, filtering support, and insight generation
- `Persistence Layer`: browser local storage handled through the custom `useLocalStorage` hook

### Architecture Goals

- Keep components modular and reusable
- Centralize shared calculations in utility functions
- Keep state ownership in the main container component
- Make the UI easy to extend with more dashboard sections in the future
- Avoid unnecessary complexity for a frontend-only assignment

## Application Flow

The application starts from `main.jsx`, which mounts the React app. The main container `App.jsx` acts as the orchestrator for state and data flow.

### Flow of Data

1. Mock transaction data is loaded as the initial state
2. Persistent values such as transactions, role, and theme are restored from local storage
3. `App.jsx` computes derived values such as:
   - summary totals
   - monthly chart data
   - category chart data
   - financial insights
   - available categories
4. These derived values are passed down to presentation components through props
5. User interactions such as search, filtering, sorting, role switching, and transaction editing update the central state
6. Updated state automatically re-renders the dashboard and is saved back to local storage

## Component Hierarchy

```text
App
├── Header
├── SummaryCards
├── BalanceTrendChart
├── CategoryDonutChart
├── InsightsPanel
├── TransactionsSection
└── TransactionFormModal
```

### Component Responsibilities

- `App.jsx`: manages global page state, derived dashboard data, modal handling, filtering logic, and transaction updates
- `Header.jsx`: displays the dashboard heading, role selector, and theme toggle
- `SummaryCards.jsx`: shows the top-level financial summary values
- `BalanceTrendChart.jsx`: renders the time-based monthly balance chart using SVG
- `CategoryDonutChart.jsx`: renders the category-based spending chart using SVG
- `InsightsPanel.jsx`: displays quick financial observations from processed data
- `TransactionsSection.jsx`: handles the transactions table, filters, search, sorting, and admin edit actions
- `TransactionFormModal.jsx`: provides the form for adding or updating transactions

## Folder Design Rationale

The folder structure is intentionally small and organized by responsibility.

- `components/`: all visual building blocks used across the dashboard
- `data/`: mock data and static configuration values
- `hooks/`: reusable React hooks for shared behavior
- `utils/`: pure helper functions for calculations and formatting

This separation keeps business logic out of presentational components and makes the project easier to maintain.

## Project Structure

```text
finance-dashboard-ui/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   ├── BalanceTrendChart.jsx
    │   ├── CategoryDonutChart.jsx
    │   ├── Header.jsx
    │   ├── InsightsPanel.jsx
    │   ├── SummaryCards.jsx
    │   ├── TransactionFormModal.jsx
    │   └── TransactionsSection.jsx
    ├── data/
    │   └── mockData.js
    ├── hooks/
    │   └── useLocalStorage.js
    └── utils/
        └── finance.js
```

## File Description

- `index.html`: root HTML file used by Vite
- `package.json`: project scripts and dependencies
- `vite.config.js`: Vite configuration
- `src/main.jsx`: React entry point
- `src/App.jsx`: main dashboard composition and state flow
- `src/styles.css`: complete styling, theme variables, layout, and responsiveness
- `src/data/mockData.js`: initial finance data and role definitions
- `src/hooks/useLocalStorage.js`: reusable hook for browser persistence
- `src/utils/finance.js`: helper functions for formatting, grouping, summaries, and insights
- `src/components/*`: modular UI components for each dashboard section

## Design Decisions

- Custom SVG charts were used instead of external chart libraries to keep the project lightweight and to demonstrate core frontend skills
- The dashboard uses a single top-level state owner in `App.jsx` so data transformations stay predictable
- Utility functions are separated from UI components so calculations remain reusable and easier to test
- Local storage was added to improve the user experience during repeated demo interactions
- Role behavior is simulated entirely on the frontend because backend access control is outside the assignment scope

## Data Model

Each transaction object follows a simple structure:

```js
{
  id: "txn-001",
  date: "2026-04-02",
  description: "Salary Deposit",
  category: "Salary",
  amount: 4800,
  type: "income"
}
```

### Transaction Fields

- `id`: unique identifier
- `date`: transaction date
- `description`: short text about the transaction
- `category`: transaction category
- `amount`: numeric amount
- `type`: `income` or `expense`

## Derived Data and Calculations

The dashboard uses computed values generated from raw transactions:

- `calculateSummary()`: computes total balance, income, and expenses
- `groupTransactionsByMonth()`: prepares data for the balance trend chart
- `groupExpensesByCategory()`: prepares data for the spending breakdown chart
- `getInsights()`: generates insight values such as top spending category and monthly comparison
- `getCategories()`: extracts unique category options for filtering
- `sortTransactions()`: sorts transaction results by selected criteria

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## Implementation Notes

- Mock transaction data is used to simulate realistic financial activity
- Charts are built with custom SVG to keep the project lightweight
- The layout uses reusable components to keep the code organized and scalable
- Local storage is used so changes remain available after refresh
- Empty states are handled in the transactions area and chart sections
- The theme is controlled through a `data-theme` attribute on the root document element
- Derived dashboard values are memoized to avoid unnecessary recalculation on every render

## Responsiveness Strategy

- Grid layouts are used for dashboard sections to adapt naturally across screen sizes
- Summary cards collapse from three columns to smaller responsive layouts
- Charts and tables are designed to remain readable on tablets and mobile devices
- Filters wrap into multiple rows on smaller screens for better usability
- Modal and form layouts collapse to a single-column structure on narrow screens

## Scalability Notes

This project is structured so it can be extended with minimal changes. Possible future improvements include:

- API integration for real transaction data
- Authentication and true role-based access control
- Pagination or grouped transaction views
- Additional charts such as cash flow, savings, or recurring expenses
- Export options for CSV or PDF
- Unit tests for utility functions and component behavior

## Requirement Coverage

### 1. Dashboard Overview

- Total Balance card
- Income card
- Expenses card
- Monthly balance trend chart
- Spending breakdown chart

### 2. Transactions Section

- Transaction list with date, description, amount, category, and type
- Search by description or category
- Filter by type
- Filter by category
- Sort by date, amount, or category

### 3. Basic Role-Based UI

- Role switcher included in the header
- Viewer mode for read-only access
- Admin mode for add and edit actions

### 4. Insights Section

- Highest spending category
- Monthly spending comparison
- Useful spending observation

### 5. State Management

- Managed using React state and local storage

### 6. UI and UX

- Responsive layout
- Clean visual hierarchy
- Readable tables and cards
- Empty-state handling
- Theme toggle

## Assumptions

- The project uses static mock data because no backend is required
- Currency is shown in USD format
- Role switching is for frontend demonstration only

