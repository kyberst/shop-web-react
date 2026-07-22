import React from 'react';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';
import { ShoppingBag, ShieldCheck } from 'lucide-react';
import { CartItem } from '@/domain/entities/cart-item.entity';

interface OrderSummaryProps {
  t: (key: string, options?: any) => string;
  items: CartItem[];
  getTotal: () => number;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ t, items, getTotal }) => {
  const total = getTotal();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6 h-fit sticky top-6">
      <div className="flex items-center gap-2.5 border-b border-gray-50 pb-4">
        <ShoppingBag size={20} className="text-gray-400" />
        <h3 className="text-lg font-bold text-gray-900">
          {t('checkout.summaryTitle', { defaultValue: 'Order Summary' })}
        </h3>
        <span className="ml-auto bg-gray-100 text-gray-700 text-xs font-bold px-2.5 py-1 rounded-full">
          {items.length} {items.length === 1 ? t('checkout.item', { defaultValue: 'item' }) : t('checkout.items', { defaultValue: 'items' })}
        </span>
      </div>

      {/* Items scrollable list */}
      <div className="max-h-[240px] overflow-y-auto space-y-3.5 pr-1 divide-y divide-gray-50">
        {items.map((item, idx) => (
          <div key={item.id} className={`flex gap-3.5 ${idx > 0 ? 'pt-3.5' : ''}`}>
            <div className="relative flex-shrink-0">
              <img 
                src={item.imageUrl} 
                alt={item.name} 
                className="w-14 h-14 object-cover rounded-xl border border-gray-100 bg-gray-50" 
              />
              <span className="absolute -top-1.5 -right-1.5 bg-gray-900 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-grow min-w-0">
              <h4 className="font-bold text-sm text-gray-900 truncate mb-0.5">{item.name}</h4>
              <p className="text-xs text-gray-400 truncate">{item.category}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="font-bold text-sm text-gray-900">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Lines */}
      <div className="space-y-3 pt-4 border-t border-gray-50 text-sm">
        <div className="flex justify-between text-gray-500">
          <span>{t('checkout.subtotal', { defaultValue: 'Subtotal' })}</span>
          <span className="font-semibold text-gray-900">{formatCurrency(total)}</span>
        </div>
        <div className="flex justify-between text-gray-500">
          <span>{t('checkout.shipping', { defaultValue: 'Shipping' })}</span>
          <span className="text-green-600 font-bold uppercase text-[11px] tracking-wider bg-green-50 px-2 py-0.5 rounded-full">
            {t('checkout.free', { defaultValue: 'Free' })}
          </span>
        </div>
        <div className="flex justify-between text-gray-500">
          <span>{t('checkout.tax', { defaultValue: 'Taxes' })}</span>
          <span className="text-gray-400 italic text-xs">{t('checkout.taxIncluded', { defaultValue: 'Included' })}</span>
        </div>
        
        <div className="border-t border-gray-100 pt-4 flex justify-between items-baseline">
          <span className="text-base font-bold text-gray-900">{t('checkout.total', { defaultValue: 'Total' })}</span>
          <span className="text-2xl font-extrabold text-[#FF6A00]">{formatCurrency(total)}</span>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="flex items-start gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-100">
        <ShieldCheck size={18} className="text-green-600 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-gray-500 leading-relaxed">
          <p className="font-bold text-gray-700">{t('checkout.securePayment', { defaultValue: 'SSL Secure Checkout' })}</p>
          <p>{t('checkout.securePaymentDesc', { defaultValue: 'Your personal and payment details are encrypted and secure.' })}</p>
        </div>
      </div>
    </div>
  );
};
