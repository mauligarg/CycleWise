import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Dashboard from './pages/Dashboard';
import CalendarPage from './pages/CalendarPage';
import TrackingPage from './pages/TrackingPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import { initStorageIfEmpty, getSettings, getAuthSession, syncFromMongoDB } from './utils/storage';

// Main Protected Layout Component
const ProtectedLayout = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [auth, setAuth] = useState(getAuthSession());

  useEffect(() => {
    const handleUpdate = () => {
      setAuth(getAuthSession());
    };
    window.addEventListener('cyclewise_data_updated', handleUpdate);
    return () => window.removeEventListener('cyclewise_data_updated', handleUpdate);
  }, []);

  if (!auth || !auth.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Sidebar
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      <div className="main-wrapper">
        <Navbar onOpenMobile={() => setIsMobileOpen(true)} />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/tracking" element={<TrackingPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  useEffect(() => {
    initStorageIfEmpty();
    syncFromMongoDB();

    const applyTheme = () => {
      const settings = getSettings();
      const theme = settings.theme || 'light';
      document.documentElement.setAttribute('data-theme', theme);
    };

    applyTheme();
    window.addEventListener('cyclewise_data_updated', applyTheme);
    return () => window.removeEventListener('cyclewise_data_updated', applyTheme);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </Router>
  );
}

export default App;
