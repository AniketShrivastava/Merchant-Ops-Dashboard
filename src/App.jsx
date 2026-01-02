// import { useState } from "react";
// import "./App.css";
// import Merchants from "./components/merchants/Merchants";
// import Dashboard from "./components/dashboard/Dashboard";
// import Sidebar from "./components/layout/Sidebar";
// import MobileHeader from "./components/layout/MobileHeader";
import { useState } from 'react';
import { LayoutDashboard, Store } from 'lucide-react';

import styles from './styles/globalStyles';
import MobileHeader from './components/layout/MobileHeader';
import Sidebar from './components/layout/Sidebar';
import Overlay from './components/layout/Overlay';

import Dashboard from './components/dashboard/Dashboard';
import Merchants from './components/merchants/Merchants';

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "merchants", label: "Merchants", icon: Store },
  ];

  return (
    <>
      <style>{styles}</style>

      <div className="app">
        <MobileHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <Sidebar
          sidebarOpen={sidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setSidebarOpen={setSidebarOpen}
          menuItems={menuItems}
        />

        {sidebarOpen && <Overlay onClose={() => setSidebarOpen(false)} />}

        <main className="main-content">
          {activeTab === "dashboard" && <Dashboard />}
          {activeTab === "merchants" && <Merchants />}
        </main>
      </div>
    </>
  );
}

export default App;
