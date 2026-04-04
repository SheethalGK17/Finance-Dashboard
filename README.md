# Finance Dashboard UI

A clean and interactive finance dashboard built with React for the Frontend Developer Intern assignment. The project focuses on UI quality, thoughtful state management, responsive behavior, and realistic finance interactions using mock data.

## Features

- Dashboard overview with `Total Balance`, `Income`, and `Expenses` summary cards
- Time-based balance trend visualization built with custom SVG
- Categorical spending breakdown using a custom donut chart
- Transactions table with search, filtering, sorting, and empty states
- Simulated role-based UI:
  - `Viewer` can explore data in read-only mode
  - `Admin` can add and edit transactions
- Insights section with highest spending category, monthly comparison, and average expense observation
- Local storage persistence for transactions, selected role, and theme
- Responsive layout for desktop, tablet, and mobile
- Optional dark mode for extra polish

## Tech Stack

- React
- Vite
- CSS
- Local component state + custom `useLocalStorage` hook

## Project Structure

```text
src/
  components/
  data/
  hooks/
  utils/
  App.jsx
  main.jsx
  styles.css
```

## Setup

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Approach

The interface is intentionally designed to feel more premium than a basic dashboard template, while still staying clear and readable. I used custom SVG charts instead of chart libraries to keep the implementation lightweight and show frontend fundamentals. Application state is organized around the main dashboard behaviors: transactions, filters, role switching, modal state, and theme persistence.

## Requirement Mapping

- `Dashboard Overview`: summary cards + trend chart + spending breakdown chart
- `Transactions Section`: searchable, filterable, sortable transaction list
- `Basic Role Based UI`: role selector with admin-only add/edit controls
- `Insights Section`: highest category, month-over-month comparison, useful observation
- `State Management`: React state with reusable local storage persistence
- `UI and UX`: responsive layout, polished visuals, empty states, clear hierarchy

## Notes

- Data is mocked and stored locally in the browser for demo purposes.
- No backend is required for this assignment.
