import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, Settings, LogOut, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';


const Sidebar = () => {
  const { user, logout } = useAuth();
  const { t, language, toggleLanguage } = useLang();

  return (
    <aside className="sidebar glass-panel">
      <div className="logo-container">
        <div className="logo-icon">🏡</div>
        <h2 className="logo-text">Quản lý hộ dân<br /><span style={{ fontSize: '0.8em', fontWeight: 'normal' }}>Phường Bến Cát</span></h2>
      </div>

      <nav className="nav-menu">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>{t('dashboard')}</span>
        </NavLink>

        <NavLink to="/households" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Users size={20} />
          <span>{t('households')}</span>
        </NavLink>

        <NavLink to="/stats" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <BarChart3 size={20} />
          <span>{t('statistics')}</span>
        </NavLink>

        <NavLink to="/residence" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FileText size={20} />
          <span>{t('residence')}</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        {/* Language Toggle */}
        <div className="nav-item" onClick={toggleLanguage}>
          <span style={{ fontWeight: 'bold', border: '1px solid currentColor', borderRadius: '4px', padding: '0 4px', fontSize: '0.8rem' }}>
            {language === 'vi' ? 'EN' : 'VN'}
          </span>
          <span>{language === 'vi' ? 'English' : 'Tiếng Việt'}</span>
        </div>

        <div className="nav-item">
          <Settings size={20} />
          <span>{t('settings')}</span>
        </div>

        {/* Logout Button */}
        <div className="nav-item danger" onClick={logout}>
          <LogOut size={20} />
          <span>{t('logout')}</span>
        </div>

        <div className="user-profile">
          <div className="avatar">A</div>
          <div className="user-info">
            <span className="name">{user?.name || 'User'}</span>
            <span className="role">{user?.role || 'Guest'}</span>
          </div>
        </div>
      </div>

      <style>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.85);
          border-radius: 0;
          border-right: 1px solid var(--glass-border);
          z-index: 100;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 3rem;
          padding: 0 0.5rem;
        }

        .logo-icon {
          font-size: 1.5rem;
          background: var(--color-primary);
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          color: white;
        }

        .logo-text {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem 1rem;
          border-radius: 0.75rem;
          color: var(--color-text-muted);
          text-decoration: none;
          transition: all 0.2s;
          font-weight: 500;
          cursor: pointer;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.5);
          color: var(--color-primary);
        }

        .nav-item.active {
          background: var(--color-primary);
          color: white;
          box-shadow: 0 4px 12px rgba(100, 100, 255, 0.3);
        }

        .nav-item.danger:hover {
          background: #ffe5e5;
          color: #ff4757;
        }

        .sidebar-footer {
          border-top: 1px solid rgba(0,0,0,0.05);
          padding-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem;
          background: rgba(255,255,255,0.5);
          border-radius: 0.75rem;
        }

        .avatar {
          width: 36px;
          height: 36px;
          background: var(--color-secondary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .name {
          font-size: 0.9rem;
          font-weight: 600;
        }
        
        .role {
          font-size: 0.75rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
