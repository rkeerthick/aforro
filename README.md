# Aforro – Sales Dashboard

A React sales dashboard built as the Aforro React assignment. Implements the Figma Sales Dashboard design and integrates a live API-driven data table.

## Project Setup

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Features Implemented

### Part 1 – Dashboard UI

- **Sidebar navigation** with logo, grouped menu items, and active-state highlighting
- **Header** with page title, live date, search input, notification bell, and user avatar
- **4 KPI metric cards** – Total Revenue, Total Orders, New Customers, Conversion Rate – each with a trend indicator (positive/negative %)
- **Revenue Overview chart** – area chart of monthly revenue using Recharts
- **Sales by Category chart** – bar chart of unit sales per category
- **Recent Orders table** – 5 mock orders with Order ID, Customer, Product, Amount, Status badge, and Date columns

### Part 2 – API Integration & Data Table (Customers page)

- Fetches live data from `https://jsonplaceholder.typicode.com/users`
- **Loading spinner** while the request is in flight
- **Error state** with a retry button if the fetch fails
- Columns: **Name**, **Email**, **Company Name**, **City**
- **Search** – filters by name or email in real-time (case-insensitive); clear button resets the input
- **Sort by name** – cycles through None → A–Z → Z–A via the column header or the toolbar button
- **Filter by city** – dropdown populated dynamically from the API response
- **Result count** badge showing filtered vs total records

---

## Assumptions & Decisions

| Decision | Reason |
|---|---|
| Vite + React 18 | Faster DX than CRA; no ejection needed |
| Tailwind CSS | Utility-first, matches Figma spacing/colour tokens quickly |
| Recharts | Lightweight, composable chart library with good React integration |
| Native `fetch` (no Axios) | No extra dependency needed for a single endpoint |
| Sort cycles None→A–Z→Z–A | UX pattern lets user reset sort without a separate button |
| City filter options are derived from API data | Avoids hardcoding; automatically adapts if the API changes |
| Customers page is a separate route/page | Keeps Part 1 (dashboard) and Part 2 (table) cleanly separated |
