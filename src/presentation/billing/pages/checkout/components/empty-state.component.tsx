import React from 'react';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  t: (key: string, options?: any) => string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ t }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-3xl shadow-sm border border-gray-100 max-w-lg mx-auto mt-10">
      <div className="bg-orange-50 p-6 rounded-full mb-6 text-[#FF6A00]">
        <ShoppingBag size={48} />
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {t('checkout.emptyTitle', { defaultValue: 'Your cart is empty' })}
      </h2>
      <p className="text-gray-500 text-center mb-8 max-w-sm">
        {t('checkout.emptySubtitle', { defaultValue: 'Add some products to your cart before proceeding to checkout.' })}
      </p>
      <Link 
        to="/" 
        className="flex items-center gap-2 bg-[#FF6A00] text-white px-8 py-3 rounded-full font-bold hover:bg-[#E65F00] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        <ArrowLeft size={18} />
        {t('checkout.returnToStore', { defaultValue: 'Return to Store' })}
      </Link>
    </div>
  );
};
