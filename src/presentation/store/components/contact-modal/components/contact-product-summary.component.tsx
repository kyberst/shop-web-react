import React from 'react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

interface ContactProductSummaryProps {
  product: Product;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}

/**
 * Renders the product image and minimum order quantity information inside the contact modal.
 */
export const ContactProductSummary: React.FC<ContactProductSummaryProps> = ({ product, t }) => {
  return (
    <div className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
      <img 
        src={product.imageUrl} 
        alt={product.name} 
        className="w-16 h-16 object-contain rounded-lg bg-white border border-gray-200 p-1 shrink-0" 
      />
      <div className="min-w-0">
        <h4 className="font-bold text-gray-900 text-sm truncate">{product.name}</h4>
        <p className="text-xs text-gray-500 mt-0.5">{product.category}</p>
        <p className="text-xs text-[#FF6A00] font-bold mt-1">
          {t('productCard.minOrder')}: {product.moq || 10} {t('productDetail.piece')}
        </p>
      </div>
    </div>
  );
};
