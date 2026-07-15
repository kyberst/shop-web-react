import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Star, MessageSquare } from 'lucide-react';

import { AccordionReviewsProps } from './accordion-reviews.types';

export const AccordionReviews: React.FC<AccordionReviewsProps> = ({
  isOpen,
  onToggle,
  t,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-gray-50/50 transition-colors"
      >
        <div className="flex items-center gap-3.5">
          <div className="p-2 rounded-xl bg-orange-50 text-[#FF6A00]">
            <MessageSquare size={18} />
          </div>
          <span className="text-sm font-black text-gray-950 uppercase tracking-wider">
            {t('productDetail.tabs.reviews')}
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
          <div className="p-6 sm:p-8 bg-gray-50/30 space-y-6">
            <h3 className="text-base font-extrabold text-gray-950">{t('productDetail.accordion.feedback')}</h3>
            <div className="space-y-5 divide-y divide-gray-100">
              <div className="pt-1">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center font-black text-[#FF6A00] text-xs">
                    JD
                  </div>
                  <div>
                    <span className="font-extrabold text-gray-950 text-xs block">Jonathan Davies</span>
                    <span className="text-[10px] text-gray-400 font-bold">{t('productDetail.accordion.roles.importManager')}</span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={11} className="fill-amber-500 text-amber-500" />)}
                </div>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {t('productDetail.accordion.reviewTexts.review1')}
                </p>
              </div>
              <div className="pt-5">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-black text-blue-600 text-xs">
                    MK
                  </div>
                  <div>
                    <span className="font-extrabold text-gray-950 text-xs block">Milena Kowalski</span>
                    <span className="text-[10px] text-gray-400 font-bold">{t('productDetail.accordion.roles.opsDirector')}</span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 mb-2">
                  {[1, 2, 3, 4].map((s) => <Star key={s} size={11} className="fill-amber-500 text-amber-500" />)}
                  <Star size={11} className="text-gray-200" />
                </div>
                <p className="text-gray-600 text-xs leading-relaxed">
                  {t('productDetail.accordion.reviewTexts.review2')}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
