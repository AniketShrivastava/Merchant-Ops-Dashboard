import { Menu, X } from 'lucide-react';

const MobileHeader = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="mobile-header">
      <button
        className="menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <h2>Admin Panel</h2>
    </header>
  );
};

export default MobileHeader;
