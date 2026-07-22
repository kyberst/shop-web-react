import React, { Suspense } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { MainLayout } from '@/presentation/shared/templates/main.layout';
import { CheckoutForm } from './components/checkout-form.view';
import { CheckoutViewProps } from './checkout-view.types';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51MockKeyMockKeyMockKey0000');

/**
 * Presentation component for the Checkout page
 */
export const CheckoutView: React.FC<CheckoutViewProps> = ({ clientSecret }) => {
  return (
    <MainLayout>
      <Suspense fallback={
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-lg mx-auto mt-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF6A00] mb-4"></div>
          <p className="text-gray-500 font-semibold">Cargando pasarela de pago...</p>
        </div>
      }>
        <Elements stripe={stripePromise}>
          <CheckoutForm clientSecret={clientSecret} />
        </Elements>
      </Suspense>
    </MainLayout>
  );
};
