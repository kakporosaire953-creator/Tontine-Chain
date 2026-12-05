import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { getMe } from '../services/api';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, setUser, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Fetch user data on mount
    const fetchUser = async () => {
      try {
        const response = await getMe();
        setUser(response.data.data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      }
    };

    fetchUser();
  }, [setUser]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'active' : ''}`} id="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <img src="/assets/images/logo-tontinechain.jpeg" alt="TontineChain" />
            <span className="logo-text">
              <span className="logo-gold">Tontine</span>
              <span className="logo-blue">Chain</span>
            </span>
          </div>
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <nav className="sidebar-nav">
          <Link
            to="/dashboard"
            className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}
          >
            <i className="fas fa-th-large"></i>
            <span>Dashboard</span>
          </Link>
          <Link
            to="/mes-tontines"
            className={`nav-item ${isActive('/mes-tontines') ? 'active' : ''}`}
          >
            <i className="fas fa-users"></i>
            <span>Mes Tontines</span>
          </Link>
          <Link
            to="/create-tontine"
            className={`nav-item ${isActive('/create-tontine') ? 'active' : ''}`}
          >
            <i className="fas fa-plus-circle"></i>
            <span>Créer une Tontine</span>
          </Link>
          <Link
            to="/join-tontine"
            className={`nav-item ${isActive('/join-tontine') ? 'active' : ''}`}
          >
            <i className="fas fa-user-plus"></i>
            <span>Rejoindre</span>
          </Link>
          <Link
            to="/paiement"
            className={`nav-item ${isActive('/paiement') ? 'active' : ''}`}
          >
            <i className="fas fa-credit-card"></i>
            <span>Paiements</span>
          </Link>
          <Link
            to="/messagerie"
            className={`nav-item ${isActive('/messagerie') ? 'active' : ''}`}
          >
            <i className="fas fa-comments"></i>
            <span>Messagerie</span>
            <span className="badge-notif">3</span>
          </Link>
          <Link
            to="/assistant-yao"
            className={`nav-item ${isActive('/assistant-yao') ? 'active' : ''}`}
          >
            <i className="fas fa-robot"></i>
            <span>Assistant YAO</span>
            <span className="badge-new">NEW</span>
          </Link>

          <div className="nav-divider"></div>

          <Link
            to="/profil"
            className={`nav-item ${isActive('/profil') ? 'active' : ''}`}
          >
            <i className="fas fa-user-circle"></i>
            <span>Mon Profil</span>
          </Link>
          <Link
            to="/profil"
            className="nav-item"
          >
            <i className="fas fa-cog"></i>
            <span>Paramètres</span>
          </Link>
          <a href="#" className="nav-item" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            <span>Déconnexion</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <div className="user-avatar">
              <i className="fas fa-user"></i>
            </div>
            <div className="user-info">
              <div className="user-name">{user?.name || 'Chargement...'}</div>
              <div className="user-email">{user?.phone || '...'}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={toggleSidebar}
      ></div>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="topbar">
          <button className="menu-btn" onClick={toggleSidebar}>
            <i className="fas fa-bars"></i>
          </button>

          <div className="topbar-search">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Rechercher..." />
          </div>

          <div className="topbar-actions">
            <button className="topbar-btn">
              <i className="fas fa-bell"></i>
              <span className="badge-dot"></span>
            </button>
            <button className="topbar-btn">
              <i className="fas fa-cog"></i>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
