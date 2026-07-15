import React from 'react';
import { ProductFormModalProps } from './product-form-modal.types';
import { useProductFormModal } from './product-form-modal.hook';
import { ProductFormModalView } from './product-form-modal.view';

/**
 * Orchestrator for Product Form Modal.
 * Unites Logic (Hook) with View (Presentation).
 */
export const ProductFormModal: React.FC<ProductFormModalProps> = (props) => {
  const hook = useProductFormModal({
    isOpen: props.isOpen,
    product: props.product,
    categories: props.categories,
    onSave: props.onSave,
  });

  return (
    <ProductFormModalView 
      {...props} 
      hook={hook} 
    />
  );
};
