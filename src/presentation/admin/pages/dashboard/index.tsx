import React from 'react';
import { useAdminDashboard } from './dashboard.hook';
import { AdminDashboardView } from './dashboard.view';

/**
 * Controller for the Admin Dashboard page
 */
export const AdminDashboardPage: React.FC = () => {
  const logic = useAdminDashboard();
  return <AdminDashboardView {...logic} />;
};

export default AdminDashboardPage;
