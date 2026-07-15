import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

import { CheckoutFormProps } from './checkout-form.types';

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ clientSecret }) => {
  const { useCartStore, useOrderStore, useAuthStore, useToastStore } = useDependencies();
  const { t } = useTranslation();
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const { items, getTotal, clearCart } = useCartStore();
  const addOrder = useOrderStore((s: any) => s.addOrder);
  const user = useAuthStore((s: any) => s.user);
  const navigate = useNavigate();
  const addToast = useToastStore((s: any) => s.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
      }
    });

    if (stripeError) {
      setError(stripeError.message ?? t('checkout.messages.errorOccurred'));
      addToast(stripeError.message ?? t('checkout.messages.paymentFailed'), 'error');
      setProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      addOrder({
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        status: 'Pending',
        customer: user?.name || user?.email?.split('@')[0] || 'Guest',
        customerEmail: user?.email || 'guest@example.com',
        userId: user?.id || 'guest-id',
        total: getTotal(),
        items: items.map((item: any) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.imageUrl
        }))
      });
      
      clearCart();
      addToast(t('checkout.messages.paymentSuccess'), 'success');
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-sans">
      <div className="p-4 border border-gray-300 rounded-lg bg-white focus-within:ring-2 focus-within:ring-[#FF6A00] focus-within:border-[#FF6A00] transition-shadow">
        <CardElement options={{ style: { base: { fontSize: '16px', color: '#111827', fontFamily: 'Inter, sans-serif', '::placeholder': { color: '#9CA3AF' } } } }} />
      </div>
      {error && <div className="text-red-600 bg-red-50 p-4 rounded-lg text-sm font-medium">{error}</div>}
      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit" 
        disabled={!stripe || processing}
        className="w-full py-3 bg-[#FF6A00] text-white rounded-full font-bold hover:bg-[#E55F00] transition-colors shadow-sm text-lg disabled:opacity-50 disabled:scale-100 cursor-pointer"
      >
        {processing ? t('checkout.form.processing') : t('checkout.form.payNow')}
      </motion.button>
    </form>
  );
};
