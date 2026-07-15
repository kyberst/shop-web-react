import React from 'react';
import { useAdminLayout } from './admin-layout.hook';
import { AdminLayoutView } from './admin-layout.view';

/**
 * Controller for the Admin Layout template
 */
export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const logic = useAdminLayout();
  return <AdminLayoutView {...logic}>{children}</AdminLayoutView>;
};

export default AdminLayout;
