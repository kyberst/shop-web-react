import React from 'react';
import { useAdminCategories } from './categories.hook';
import { AdminCategoriesView } from './categories.view';

/**
 * Controller for the Admin Categories page
 */
export const AdminCategoriesPage: React.FC = () => {
  const logic = useAdminCategories();
  return <AdminCategoriesView {...logic} />;
};

export default AdminCategoriesPage;
