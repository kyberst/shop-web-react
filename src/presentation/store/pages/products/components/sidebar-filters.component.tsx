import React from 'react';
import { motion } from 'motion/react';
import { Filter, ChevronDown, List, RefreshCw } from 'lucide-react';

import { SidebarFiltersProps } from './sidebar-filters.types';

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({
  categories,
  category,
  setCategory,
  tradeAssurance,
  setTradeAssurance,
  verifiedOnly,
  setVerifiedOnly,
  tempMin,
  setTempMin,
  tempMax,
  setTempMax,
  handleApplyPrice,
  handleClearPrice,
  t,
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full lg:w-64 shrink-0 hidden lg:block font-sans"
    >
      <div className="bg-white rounded-2xl shadow-xs border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50/75 border-b border-gray-200 flex items-center gap-2 font-bold text-gray-900">
          <List size={18} className="text-[#FF6A00]" />
          <h3 className="text-sm uppercase tracking-wider font-extrabold">
            {t('products.myMarkets', { defaultValue: 'My Markets' })}
          </h3>
        </div>
        <ul className="py-2">
          {categories.map(c => (
            <li key={c}>
              <button
                onClick={() => setCategory(c)}
                className={`w-full text-left px-5 py-2.5 text-xs font-bold transition-all flex items-center justify-between group ${
                  category === c 
                    ? 'text-[#FF6A00] bg-orange-50/50' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#FF6A00]'
                }`}
              >
                {c === 'All' ? t('products.globalSources', { defaultValue: 'Global Sources' }) : c}
                <ChevronDown size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity -rotate-90 ${category === c ? 'opacity-100' : ''}`} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 bg-white rounded-2xl shadow-xs border border-gray-200 p-5 space-y-6">
        <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-2 uppercase tracking-wider border-b border-gray-100 pb-3">
          <Filter size={16} className="text-[#FF6A00]" /> {t('products.filters', { defaultValue: 'Filters' })}
        </h3>
        
        <div className="space-y-3">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            {t('products.supplierTypes', { defaultValue: 'Supplier Types' })}
          </h4>
          <label className="flex items-center gap-2.5 text-xs font-bold text-gray-600 cursor-pointer hover:text-[#FF6A00] transition-colors">
            <input 
              type="checkbox" 
              checked={tradeAssurance}
              onChange={(e) => setTradeAssurance(e.target.checked)}
              className="rounded border-gray-300 text-[#FF6A00] focus:ring-[#FF6A00] h-4 w-4" 
            />
            {t('products.tradeAssurance', { defaultValue: 'Trade Assurance' })}
          </label>
          <label className="flex items-center gap-2.5 text-xs font-bold text-gray-600 cursor-pointer hover:text-[#FF6A00] transition-colors">
            <input 
              type="checkbox" 
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="rounded border-gray-300 text-[#FF6A00] focus:ring-[#FF6A00] h-4 w-4" 
            />
            {t('products.verifiedSupplier', { defaultValue: 'Verified Supplier' })}
          </label>
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-3">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            {t('products.price', { defaultValue: 'Price' })} (USD)
          </h4>
          <div className="flex items-center gap-2">
            <input 
              type="number" 
              placeholder={t('products.min', { defaultValue: 'Min' })} 
              value={tempMin}
              onChange={(e) => setTempMin(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none focus:border-[#FF6A00]" 
            />
            <span className="text-gray-400 text-xs font-bold">-</span>
            <input 
              type="number" 
              placeholder={t('products.max', { defaultValue: 'Max' })} 
              value={tempMax}
              onChange={(e) => setTempMax(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-bold outline-none focus:border-[#FF6A00]" 
            />
          </div>
          <div className="flex gap-2 pt-1">
            <button 
              onClick={handleApplyPrice}
              className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-1.5 rounded-lg text-xs font-extrabold transition-colors shadow-xs"
            >
              {t('products.ok', { defaultValue: 'OK' })}
            </button>
            <button 
              onClick={handleClearPrice}
              className="px-2.5 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-lg text-xs font-extrabold transition-colors"
            >
              <RefreshCw size={12} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
