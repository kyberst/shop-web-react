import React from 'react';
import { CardElement as StripeCardElement } from '@stripe/react-stripe-js';
import { motion } from 'motion/react';
import { CreditCard, Lock, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PaymentSectionProps {
  t: (key: string, options?: any) => string;
  stripe: any;
  processing: boolean;
  error: string | null;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({
  t,
  stripe,
  processing,
  error,
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
        <div className="bg-orange-50 p-2 rounded-xl text-[#FF6A00]">
          <CreditCard size={22} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {t('checkout.paymentTitle', { defaultValue: 'Payment Details' })}
          </h3>
          <p className="text-xs text-gray-500">
            {t('checkout.paymentSubtitle', { defaultValue: 'All transactions are secure and encrypted.' })}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          {t('checkout.form.cardInfo', { defaultValue: 'Credit or Debit Card' })}
        </label>
        
        <div className="p-4 border border-gray-200 rounded-xl bg-gray-50 hover:bg-white focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FF6A00]/20 focus-within:border-[#FF6A00] transition-all">
          <StripeCardElement 
            options={{ 
              style: { 
                base: { 
                  fontSize: '15px', 
                  color: '#111827', 
                  fontFamily: 'system-ui, sans-serif', 
                  '::placeholder': { color: '#9CA3AF' } 
                } 
              } 
            }} 
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl text-sm font-semibold">
            <ShieldAlert size={18} className="flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center">
        <motion.button 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit" 
          disabled={!stripe || processing}
          className="w-full sm:w-auto px-10 py-3.5 bg-[#FF6A00] text-white rounded-xl font-bold hover:bg-[#E55F00] transition-colors shadow-md hover:shadow-lg text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:scale-100 cursor-pointer"
        >
          {processing ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></span>
              {t('checkout.form.processing', { defaultValue: 'Processing...' })}
            </span>
          ) : (
            <>
              <Lock size={16} />
              {t('checkout.form.payNow', { defaultValue: 'Pay Now' })}
            </>
          )}
        </motion.button>
        
        <Link to="/cart" className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
          {t('checkout.form.cancel', { defaultValue: 'Back to Cart' })}
        </Link>
      </div>
    </div>
  );
};
