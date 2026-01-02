#  Merchant Ops Dashboard

A responsive **Merchant Operations Dashboard** built with **React**, featuring merchant management, analytics, pagination, add/edit flows, and dark/light theming.

---

##  Features

###  Layout & Navigation
- Top navigation bar with app title **Merchant Ops Dashboard**
- Sidebar navigation to switch between:
  - Dashboard
  - Merchants
- Responsive design for desktop & mobile
- Mobile sidebar toggle with overlay

---

###  Dashboard
- Dynamic summary statistics calculated from merchant data:
  - Total Monthly Volume
  - Average Success Rate
  - Active Merchants Count
  - High Risk Merchants Count
- Simple visualization:
  - Volume grouped by Risk Level
  - Mini bar chart (CSS-based, no chart library)
- Updates automatically when merchant data changes

---

### Merchants Management
- Merchant table with:
  - Name
  - Country
  - Status (active / paused / blocked)
  - Monthly Volume
  - Chargeback Ratio (%)
  - Risk Level (low / medium / high)
- Pagination support
- Explicit **Edit** button per merchant
- **Add Merchant** button to create new merchants

---

###  Add / Edit Merchant
- Single reusable form for both Add & Edit
- Opens in a modal dialog
- Prefilled data when editing
- Client-side validation
- Updates merchant list instantly
- Data persisted using `localStorage`

---

### Theme Support
- Light / Dark theme toggle
- Theme-aware colors for:
  - Tables
  - Forms
  - Status & Risk badges
  - Buttons
- Theme persisted in `localStorage`
- CSS variables used everywhere (no hard-coded colors)

---

###  Responsive Design
- Optimized for mobile, tablet, and desktop
- Sidebar collapses on mobile
- Forms and tables adapt to small screens

---

## Tech Stack

- **React** (Vite compatible)
- **JavaScript (ES6+)**
- **Custom CSS (Theme Variables)**
- **LocalStorage** (data persistence)
- No external UI or chart libraries

---

##  Project Structure

```text
src/
├── components/
│   ├── layout/
│   │   ├── TopNav.jsx
│   │   └── Sidebar.jsx
│   ├── dashboard/
│   │   ├── Dashboard.jsx
│   │   └── Dashboard.css
│   ├── merchants/
│   │   ├── Merchants.jsx
│   │   ├── MerchantForm.jsx
│   │   ├── Merchants.css
│   │   └── merchant.css
│   └── ThemeToggle.jsx
├── data/
│   └── merchants.json
├── hooks/
│   └── useTheme.js
├── styles/
│   ├── global.css
│   └── layout.css
├── App.jsx
└── main.jsx
---
  Project Structure
##   Getting Started

Install dependencies
      npm install
React icon library
      npm install lucide-react

Start development server
      npm run dev
      Open in browser
       http://localhost:5173