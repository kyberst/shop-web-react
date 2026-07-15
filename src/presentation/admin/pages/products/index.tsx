import React from 'react';
import { useAdminProducts } from './products.hook';
import { AdminProductsView } from './products.view';

/**
 * Controller for the Admin Products page
 */
export const AdminProductsPage: React.FC = () => {
  const logic = useAdminProducts();
  return <AdminProductsView {...logic} />;
};

export default AdminProductsPage;
