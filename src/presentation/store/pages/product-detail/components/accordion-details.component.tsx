import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, FileText } from 'lucide-react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

import { AccordionDetailsProps } from './accordion-details.types';

export const AccordionDetails: React.FC<AccordionDetailsProps> = ({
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
            <FileText size={18} />
          </div>
          <span className="text-sm font-black text-gray-950 uppercase tracking-wider">
            {t('productDetail.tabs.details')}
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
          <div className="p-6 sm:p-8 bg-gray-50/30 space-y-4">
            <h3 className="text-base font-extrabold text-gray-950">{t('productDetail.accordion.overview')}</h3>
            <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
            <p className="text-gray-600 leading-relaxed text-sm">
              {t('productDetail.accordion.sourcingInfo', { name: product.name.toLowerCase() })}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};
