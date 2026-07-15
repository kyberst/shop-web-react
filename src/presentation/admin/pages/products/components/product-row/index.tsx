import React from 'react';
import { ProductRowProps } from './product-row.types';
import { ProductRow as ProductRowView } from './product-row.view';

export const ProductRow: React.FC<ProductRowProps> = (props) => {
  return <ProductRowView {...props} />;
};

export default ProductRow;
