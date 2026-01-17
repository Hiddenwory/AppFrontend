import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content-wrapper">
        <div className="content-container animate-fade-in">
          <Outlet />
        </div>
      </main>

      <style>{`
        .layout {
          display: flex;
          min-height: 100vh;
        }

        .main-content-wrapper {
          flex: 1;
          margin-left: 260px; /* Sidebar width */
          padding: 2rem;
          width: calc(100% - 260px);
        }

        .content-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .main-content-wrapper {
            margin-left: 0;
            width: 100%;
            padding-bottom: 80px; /* Bottom nav space */
          }
          /* Sidebar would need to become a mobile bottom nav or drawer in a real production app */
        }
      `}</style>
    </div>
  );
};

export default Layout;
