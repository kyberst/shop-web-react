import React from 'react';

import { MobileCategoriesProps } from './mobile-categories.types';

export const MobileCategories: React.FC<MobileCategoriesProps> = ({
  categories,
  category,
  setCategory,
  t,
}) => {
  return (
    <div className="lg:hidden w-full overflow-x-auto flex gap-2 pb-3 pt-1 mb-1 scrollbar-none snap-x font-sans">
      {categories.map(c => (
        <button
          key={c}
          onClick={() => setCategory(c)}
          className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 snap-align-start transition-all border ${
            category === c
              ? 'bg-[#FF6A00] border-[#FF6A00] text-white shadow-sm'
              : 'bg-white text-gray-700 border-gray-200 hover:border-[#FF6A00]'
          }`}
        >
          {c === 'All' ? t('products.globalSources', { defaultValue: 'Global Sources' }) : c}
        </button>
      ))}
    </div>
  );
};
