import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sliders } from 'lucide-react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

import { AccordionSpecsProps } from './accordion-specs.types';

export const AccordionSpecs: React.FC<AccordionSpecsProps> = ({
  isOpen,
  onToggle,
  t,
  product
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-gray-50/50 transition-colors"
      >
        <div className="flex items-center gap-3.5">
          <div className="p-2 rounded-xl bg-orange-50 text-[#FF6A00]">
            <Sliders size={18} />
          </div>
          <span className="text-sm font-black text-gray-950 uppercase tracking-wider">
            {t('productDetail.tabs.specifications')}
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={18} className="text-gray-400" />
        </motion.div>
      </button>

      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="overflow-hidden border-t border-gray-150"
        >
          <div className="p-6 sm:p-8 bg-gray-50/30 max-w-2xl">
            <h3 className="text-base font-extrabold text-gray-950 mb-4">{t('productDetail.accordion.specifications')}</h3>
            <div className="divide-y divide-gray-150 text-sm border-t border-gray-150">
              <div className="grid grid-cols-3 py-3">
                <span className="text-gray-500 font-bold text-xs">{t('productDetail.accordion.category')}</span>
                <span className="col-span-2 text-gray-950 font-bold text-xs">{product.category}</span>
              </div>
              <div className="grid grid-cols-3 py-3">
                <span className="text-gray-500 font-bold text-xs">{t('productDetail.accordion.modelIdentifier')}</span>
                <span className="col-span-2 text-gray-950 font-mono text-xs font-bold">B2B-PRO-{product.id}Z</span>
              </div>
              <div className="grid grid-cols-3 py-3">
                <span className="text-gray-500 font-bold text-xs">{t('productDetail.accordion.leadTime')}</span>
                <span className="col-span-2 text-gray-950 font-bold text-xs">{t('productDetail.accordion.leadTimeValue')}</span>
              </div>
              <div className="grid grid-cols-3 py-3">
                <span className="text-gray-500 font-bold text-xs">{t('productDetail.accordion.certification')}</span>
                <span className="col-span-2 text-gray-950 font-bold text-xs">{t('productDetail.accordion.certificationValue')}</span>
              </div>
              <div className="grid grid-cols-3 py-3">
                <span className="text-gray-500 font-bold text-xs">{t('productDetail.accordion.origin')}</span>
                <span className="col-span-2 text-gray-950 font-bold text-xs">{t('productDetail.accordion.port', { location: product.supplierCountry === 'VN' ? 'Haiphong' : 'Shenzhen' })}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
