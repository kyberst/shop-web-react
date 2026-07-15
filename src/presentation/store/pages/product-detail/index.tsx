import React from 'react';
import { ProductDetailView } from './product-detail.view';
import { useProductDetail } from './product-detail.hook';

/**
 * Controller for the Product Detail page
 */
export const ProductDetailPage: React.FC = () => {
  const logic = useProductDetail();
  return <ProductDetailView {...logic} />;
};

export default ProductDetailPage;
