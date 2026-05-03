import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AdminDashboardLayout from './AdminDashboardLayout';
import AdminDashboard from './AdminDashboard';
import AdminCreateForm from './AdminCreateForm';
import AdminList from './AdminList';
import ApplicationManagement from './ApplicationManagement';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    // Clear localStorage
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    
    // Navigate to login
    navigate('/admin/login');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    // Update URL based on tab
    switch (tab) {
      case 'dashboard':
        navigate('/admin/dashboard');
        break;
      case 'applications':
        navigate('/admin/applications');
        break;
      case 'admin-management':
        navigate('/admin/manage-admins');
        break;
      case 'create-admin':
        navigate('/admin/create-admin');
        break;
      default:
        navigate('/admin/dashboard');
    }
  };

  const handleAdminCreated = () => {
    setActiveTab('admin-management');
    setRefreshTrigger(prev => prev + 1);
    navigate('/admin/manage-admins');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'applications':
        return <ApplicationManagement />;
      case 'admin-management':
        return (
          <div className="p-6">
            <AdminList 
              onCreateNew={() => handleTabChange('create-admin')}
              refreshTrigger={refreshTrigger}
            />
          </div>
        );
      case 'create-admin':
        return (
          <div className="p-6">
            <AdminCreateForm 
              onSuccess={handleAdminCreated}
              onCancel={() => handleTabChange('admin-management')}
            />
          </div>
        );
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AdminDashboardLayout
      activeTab={activeTab}
      onTabChange={handleTabChange}
      onLogout={handleLogout}
    >
      {renderContent()}
    </AdminDashboardLayout>
  );
}
