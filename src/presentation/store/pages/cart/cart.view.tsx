import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MainLayout } from '@/presentation/shared/templates/main.layout';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';

import { CartViewProps } from './cart-view.types';

/**
 * View for the Cart page
 */
export const CartView: React.FC<CartViewProps> = ({
  t,
  items,
  removeItem,
  updateQuantity,
  getTotal,
}) => {
  if (items.length === 0) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center py-16">
          <div className="bg-white p-8 rounded-full shadow-sm mb-6 inline-block">
            <ShoppingBag size={64} className="text-gray-300" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('cart.emptyTitle', { defaultValue: 'Your cart is empty' })}</h1>
          <p className="text-gray-600 mb-8">{t('cart.emptySubtitle', { defaultValue: 'Looks like you haven\'t added anything yet' })}</p>
          <Link to="/" className="bg-[#FF6A00] text-white px-8 py-3 rounded-full font-bold hover:bg-[#E65F00] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            {t('cart.continueShopping', { defaultValue: 'Start Shopping' })}
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          {t('cart.title', { defaultValue: 'Shopping Cart', count: items.length })}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 transition-all hover:shadow-md">
                <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                <div className="flex-grow">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-1">{item.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5 hover:text-[#FF6A00] transition-colors">
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-900">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1.5 hover:text-[#FF6A00] transition-colors">
                        <Plus size={16} />
                      </button>
                    </div>
                    <p className="font-extrabold text-xl text-[#FF6A00]">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-fit space-y-6">
            <h2 className="text-xl font-bold text-gray-900 pb-4 border-b border-gray-50">{t('cart.summary', { defaultValue: 'Order Summary' })}</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600 font-medium">
                <span>{t('cart.subtotal', { defaultValue: 'Subtotal' })}</span>
                <span className="text-gray-900 font-bold">{formatCurrency(getTotal())}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-medium">
                <span>{t('cart.shipping', { defaultValue: 'Shipping' })}</span>
                <span className="text-green-600 font-bold uppercase text-xs tracking-wider bg-green-50 px-2 py-0.5 rounded-full">{t('cart.free', { defaultValue: 'Free' })}</span>
              </div>
              <div className="border-t border-gray-50 pt-4 flex justify-between items-baseline">
                <span className="text-lg font-bold text-gray-900">{t('cart.total', { defaultValue: 'Total' })}</span>
                <span className="text-3xl font-extrabold text-[#FF6A00]">{formatCurrency(getTotal())}</span>
              </div>
            </div>
            <Link to="/checkout" className="w-full bg-[#FF6A00] text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#E65F00] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mt-6">
              {t('cart.checkout', { defaultValue: 'Proceed to Checkout' })}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
