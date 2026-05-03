import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import CriteriaCards from './components/CriteriaCards';
import CriteriaDetail from './components/CriteriaDetail';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import AdminDashboardPage from './components/AdminDashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import { Criteria } from './lib/supabase';
import Criterion1 from "./components/Criterion1";
import Criterion2 from "./components/Criterion2";
import Criterion3 from "./components/Criterion3";

function App() {
  // Main app state for public website
  const [selectedCriteria, setSelectedCriteria] = useState<Criteria | null>(null);

  const handleNavigate = (section: string) => {
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'programs' || section === 'accreditation') {
      const programsRef = document.getElementById('programs');
      programsRef?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyNow = () => {
    const programsRef = document.getElementById('programs');
    programsRef?.scrollIntoView({ behavior: 'smooth' });
  };

  // Public Website Component
  function PublicWebsite() {
    return (
      <div className="min-h-screen bg-white">
        <Navbar onNavigate={handleNavigate} onApplyNow={handleApplyNow} />
        <HeroSlider />
        <div id="programs">
          <CriteriaCards onCardClick={setSelectedCriteria} />
        </div>
        {selectedCriteria && (
          <CriteriaDetail
            criteria={selectedCriteria}
            onClose={() => setSelectedCriteria(null)}
          />
        )}
        <Footer/>
        <Chatbot />
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicWebsite />} />
        <Route path="/criterion1" element={<Criterion1 />} />
        <Route path="/criterion2" element={<Criterion2 />} />
        <Route path="/criterion3" element={<Criterion3 />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<LoginPage />} />
        
        {/* Protected Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/applications" element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/manage-admins" element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/create-admin" element={
          <ProtectedRoute>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />
        
        {/* Redirect /admin to dashboard if logged in, otherwise to login */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        
        {/* Fallback route - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
