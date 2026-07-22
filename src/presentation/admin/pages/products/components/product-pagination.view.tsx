import React from 'react';
import { TFunction } from 'i18next';

interface ProductPaginationProps {
  t: TFunction;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
}

export const ProductPagination: React.FC<ProductPaginationProps> = ({
  t,
  currentPage,
  setCurrentPage,
  totalPages,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-between items-center bg-gray-50 px-6 py-4 border-t border-gray-200 text-xs font-bold text-gray-600">
      <button
        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg disabled:opacity-50 transition-colors cursor-pointer"
      >
        {t('common.prev', { defaultValue: 'Previous' })}
      </button>
      <span>{t('common.pageOf', { defaultValue: 'Page {{current}} of {{total}}', current: currentPage, total: totalPages })}</span>
      <button
        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg disabled:opacity-50 transition-colors cursor-pointer"
      >
        {t('common.next', { defaultValue: 'Next' })}
      </button>
    </div>
  );
};
