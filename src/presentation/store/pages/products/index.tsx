import React from 'react';
import { useProducts } from './products.hook';
import { ProductsView } from './products.view';

/**
 * Controller for the Products page
 */
export const ProductsPage: React.FC = () => {
  const logic = useProducts();
  return <ProductsView {...logic} />;
};

export default ProductsPage;
