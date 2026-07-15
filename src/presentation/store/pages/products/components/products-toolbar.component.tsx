import React from 'react';
import { motion } from 'motion/react';

import { ProductsToolbarProps } from './products-toolbar.types';

export const ProductsToolbar: React.FC<ProductsToolbarProps> = ({
  category,
  totalItems,
  sortBy,
  setSortBy,
  t,
  limit,
  setPageSize,
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-2xl shadow-xs border border-gray-200 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans"
    >
      <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
        <span>{category === 'All' ? t('products.globalSources', { defaultValue: 'Global Sources' }) : category}</span>
        <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
          {totalItems} {t('products.items', { defaultValue: 'items' })}
        </span>
      </h2>
      <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-600">
        <div className="flex items-center gap-2">
          <span>{t('products.showAmount', { defaultValue: 'Show' })}:</span>
          <select
            className="border-gray-200 border rounded-lg outline-none cursor-pointer focus:ring-[#FF6A00] focus:border-[#FF6A00] py-1.5 px-2 text-xs font-extrabold bg-white"
            value={limit}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            <option value={4}>4 {t('products.perPage', { defaultValue: 'per page' })}</option>
            <option value={8}>8 {t('products.perPage', { defaultValue: 'per page' })}</option>
            <option value={12}>12 {t('products.perPage', { defaultValue: 'per page' })}</option>
            <option value={24}>24 {t('products.perPage', { defaultValue: 'per page' })}</option>
            <option value={48}>48 {t('products.perPage', { defaultValue: 'per page' })}</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span>{t('products.sortBy', { defaultValue: 'Sort by' })}:</span>
          <select 
            className="border-gray-200 border rounded-lg outline-none cursor-pointer focus:ring-[#FF6A00] focus:border-[#FF6A00] py-1.5 pl-3 pr-8 text-xs font-extrabold bg-white"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="best">{t('products.bestMatch', { defaultValue: 'Best Match' })}</option>
            <option value="priceAsc">{t('products.priceLowHigh', { defaultValue: 'Price: Low to High' })}</option>
            <option value="priceDesc">{t('products.priceHighLow', { defaultValue: 'Price: High to Low' })}</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
};
