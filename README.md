# 📊 Merchant Ops Dashboard

A modern **Merchant Operations Dashboard** built with **React + Vite**, designed to manage merchants, analyze risk, and visualize business metrics through interactive charts and tables.

This project demonstrates **real‑world admin dashboard patterns** including CRUD operations, filtering, pagination, charts, theming, and drill‑down interactions.

---

## 🚀 Features Overview

### 🧭 Layout & Navigation
- Top navigation with app title **Merchant Ops Dashboard**
- Sidebar navigation:
  - Dashboard
  - Merchants
- Responsive layout (desktop + mobile)
- Mobile sidebar with overlay

---

### 📊 Dashboard
- Dynamic metrics calculated from merchant data:
  - Total Monthly Volume
  - Average Success Rate
  - Active Merchants Count
  - High‑Risk Merchants Count
- **Two interactive charts**:
  1. **Monthly Volume by Risk Level**
  2. **Merchant Count by Status**
- Multi‑color bars (risk‑wise & status‑wise)
- Chart drill‑down:
  - Clicking a bar opens a modal with underlying merchant data
- Filters:
  - Status filter
  - Risk filter
- Fully responsive charts using **Recharts**

---

### 🧾 Merchants Management
- Merchant table with:
  - Name
  - Country
  - Status (Active / Paused / Blocked)
  - Monthly Volume
  - Chargeback Ratio (%)
  - Risk Level (Low / Medium / High)
- Search, filter, and sort support
- Pagination
- Add Merchant
- Edit Merchant
- Reusable form for Add / Edit
- Modal‑based forms

---

### ✏️ Add / Edit Merchant
- Single reusable form component
- Validation for inputs
- Prefilled data during edit
- Updates reflected instantly across:
  - Merchant table
  - Dashboard metrics
  - Charts
- Data persisted using **localStorage**

---

### 🎨 Theme Support
- Light / Dark theme toggle
- Theme persisted using `localStorage`
- CSS variables used everywhere (no hard‑coded colors)
- Charts, tables, forms, and badges adapt automatically

---

### 📱 Responsive Design
- Desktop, tablet, and mobile friendly
- Responsive tables and charts
- Sidebar collapses on small screens
- Modals optimized for mobile view

---

## 🛠 Tech Stack

- **React (Vite)**
- **JavaScript (ES6+)**
- **Recharts** (charts & visualizations)
- **Custom CSS (CSS variables for theming)**
- **LocalStorage** (data persistence)
- No UI framework or backend required

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/Merchant-Ops-Dashboard.git
cd Merchant-Ops-Dashboard



  Project Structure
##   Getting Started

Install dependencies
      npm install
React icon library
      npm install lucide-react
      npm install recharts


Start development server
      npm run dev
      Open in browser
       http://localhost:5173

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
