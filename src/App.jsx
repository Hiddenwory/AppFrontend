import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider, useLang } from './context/LanguageContext';
import Layout from './components/Layout';
import HouseholdList from './components/HouseholdList';
import HouseholdModal from './components/HouseholdModal';
import StatsPage from './pages/StatsPage';
import LoginPage from './pages/LoginPage';
import ResidencePage from './pages/ResidencePage';
import HouseholdDetailPage from './pages/HouseholdDetailPage';
import { initialHouseholds } from './data/mockData';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Main App Content (Inner)
const AppContent = () => {
  const [households, setHouseholds] = useState(initialHouseholds);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const handleAdd = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this household?')) {
      setHouseholds(households.filter(h => h.id !== id));
    }
  };

  const handleSave = (data) => {
    if (editingItem) {
      setHouseholds(households.map(h =>
        h.id === editingItem.id ? { ...h, ...data } : h
      ));
    } else {
      const newId = Math.max(...households.map(h => h.id), 0) + 1;
      setHouseholds([{ id: newId, joinedDate: new Date().toISOString(), ...data }, ...households]);
    }
    setIsModalOpen(false);
  };

  const { t } = useLang();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Layout Routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/households" replace />} />

        <Route path="households" element={
          <>
            <div className="page-header">
              <h1>{t('households')}</h1>
              <button className="btn btn-primary" onClick={handleAdd}>
                {t('addHousehold')}
              </button>
            </div>
            <HouseholdList
              households={households}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            <HouseholdModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onSave={handleSave}
              initialData={editingItem}
            />
          </>
        } />

        <Route path="households/:id" element={<HouseholdDetailPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="residence" element={<ResidencePage households={households} />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
          <style>{`
            .page-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 2rem;
            }
            
            .page-header h1 {
              color: var(--color-primary);
              font-size: 2rem;
            }
          `}</style>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
