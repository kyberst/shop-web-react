import React from 'react';
import { useAdminOrders } from './orders.hook';
import { AdminOrdersView } from './orders.view';

/**
 * Controller for the Admin Orders page
 */
export const AdminOrdersPage: React.FC = () => {
  const logic = useAdminOrders();
  return <AdminOrdersView {...logic} />;
};

export default AdminOrdersPage;
