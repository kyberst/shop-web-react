import React from 'react';
import { X, Globe, MessageSquare } from 'lucide-react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

interface ContactHeaderProps {
  product: Product;
  onClose: () => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}

/**
 * Renders the header section of the contact supplier modal.
 */
export const ContactHeader: React.FC<ContactHeaderProps> = ({ product, onClose, t }) => {
  return (
    <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
      <div className="flex items-center gap-2.5">
        <div className="p-2 bg-orange-100 text-[#FF6A00] rounded-xl">
          <MessageSquare size={20} />
        </div>
        <div>
          <h3 className="font-extrabold text-gray-900 text-base leading-none">{t('contact.modalTitle')}</h3>
          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
            <Globe size={12} className="text-gray-400" />
            <span>{t('contact.inquiryFor', { name: product.supplierName ?? 'Supplier' })}</span>
            <span className="px-1.5 py-0.5 text-[9px] font-black bg-gray-200 text-gray-700 rounded uppercase">
              {product.supplierCountry || 'CN'}
            </span>
          </p>
        </div>
      </div>
      <button 
        onClick={onClose}
        className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-900 rounded-lg transition-all"
      >
        <X size={18} />
      </button>
    </div>
  );
};
