const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    background-color: #f5f5f5;
  }

  .app {
    display: flex;
    min-height: 100vh;
    min-width: 100vw;
  }

  /* Mobile Header */
  .mobile-header {
    display: none;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    background-color: #ffffff;
    border-bottom: 1px solid #e0e0e0;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
  }

  .menu-toggle {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    display: flex;
    align-items: center;
    color: #333;
  }

  .mobile-header h2 {
    font-size: 1.25rem;
    color: #333;
  }

  /* Sidebar */
  .sidebar {
    width: 250px;
    background-color: #1a1a2e;
    color: #ffffff;
    padding: 2rem 0;
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    transition: transform 0.3s ease;
    z-index: 200;
  }

  .sidebar-header {
    padding: 0 1.5rem 2rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .sidebar-header h2 {
    font-size: 1.5rem;
    font-weight: 600;
  }

  .sidebar-nav {
    padding: 1.5rem 0;
    display: flex;
    flex-direction: column;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.875rem 1.5rem;
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.7);
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 1rem;
    width: 100%;
    text-align: left;
  }

  .nav-item:hover {
    background-color: rgba(255, 255, 255, 0.05);
    color: #ffffff;
  }

  .nav-item.active {
    background-color: rgba(79, 70, 229, 0.2);
    color: #ffffff;
    border-left: 3px solid #4f46e5;
  }

  /* Overlay */
  .overlay {
    display: none;
  }

  /* Main Content */
  .main-content {
    flex: 1;
    margin-left: 250px;
    padding: 2rem;
    transition: margin-left 0.3s ease;
  }

  .page-content h1 {
    font-size: 2rem;
    margin-bottom: 2rem;
    color: #333;
  }

  /* Dashboard Cards */
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  .card {
    background: #ffffff;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .card h3 {
    font-size: 0.875rem;
    color: #666;
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    font-weight: 500;
  }

  .metric {
    font-size: 2rem;
    font-weight: 700;
    color: #333;
    margin: 0.5rem 0;
  }

  .trend {
    font-size: 0.875rem;
    font-weight: 500;
  }

  .trend.positive {
    color: #10b981;
  }

  .trend.negative {
    color: #ef4444;
  }

  /* Merchants */
.merchant-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  width: 100%;
}

.merchant-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

  .merchant-avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-weight: 600;
    font-size: 1.25rem;
  }

  .merchant-info {
    flex: 1;
  }

  .merchant-info h3 {
    font-size: 1.125rem;
    color: #333;
    margin-bottom: 0.25rem;
  }

  .merchant-info p {
    font-size: 0.875rem;
    color: #666;
    margin-bottom: 0.5rem;
  }

  .status {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .status.active {
    background-color: #d1fae5;
    color: #065f46;
  }

  .status.pending {
    background-color: #fef3c7;
    color: #92400e;
  }

  /* Mobile Responsive */
  @media (max-width: 768px) {
    .mobile-header {
      display: flex;
    }

    .sidebar {
      transform: translateX(-100%);
    }

    .sidebar.open {
      transform: translateX(0);
    }

    .sidebar-header h2 {
      display: block;
    }

    .overlay {
      display: block;
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 150;
    }

    .main-content {
      margin-left: 0;
      margin-top: 60px;
      padding: 1rem;
    }

    .page-content h1 {
      font-size: 1.5rem;
    }

    .card-grid {
      grid-template-columns: 1fr;
    }
  }
   /* =========================
   THEME VARIABLES
   ========================= */

:root {
  --bg-color: #f5f5f5;
  --surface-color: #ffffff;
  --text-color: #1f2937;
  --muted-text: #6b7280;
  --border-color: #e5e7eb;

  --primary-color: #4f46e5;
  --primary-hover: #4338ca;

  --warning-bg: #fff3cd;
  --warning-text: #92400e;
}

[data-theme="dark"] {
  --bg-color: #0f172a;
  --surface-color: #111827;
  --text-color: #e5e7eb;
  --muted-text: #9ca3af;
  --border-color: #374151;

  --primary-color: #6366f1;
  --primary-hover: #818cf8;

  --warning-bg: #422006;
  --warning-text: #facc15;
}

/* =========================
   GLOBAL STYLES
   ========================= */

body {
  background-color: var(--bg-color);
  color: var(--text-color);
}

/* Containers */
.card,
.modal,
.merchant-form,
.merchant-table {
  background-color: var(--surface-color);
  color: var(--text-color);
}

/* Tables */
.merchant-table th,
.merchant-table td {
  border-bottom: 1px solid var(--border-color);
}

.merchant-table th {
  color: var(--muted-text);
}

/* Inputs */
input,
select {
  background-color: var(--surface-color);
  color: var(--text-color);
  border: 1px solid var(--border-color);
}

input::placeholder {
  color: var(--muted-text);
}

/* Buttons */
.btn-primary {
  background-color: var(--primary-color);
  color:rgb(239, 233, 233);
  border: none;
  padding: 0.55rem 1.1rem;
  border-radius: 6px;
  cursor: pointer;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

/* Warning box */
.warning {
  background-color: var(--warning-bg);
  color: var(--warning-text);
  padding: 0.6rem;
  border-left: 4px solid var(--warning-text);
  margin: 0.5rem 0;
}

`;

export default styles;
