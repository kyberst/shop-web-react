import React, { Suspense } from 'react';
import { CheckoutForm } from './components/checkout-form.component';

import { CheckoutViewProps } from './checkout-view.types';

/**
 * Presentation component for the Checkout page
 */
export const CheckoutView: React.FC<CheckoutViewProps> = ({ clientSecret }) => {
  return (
    <div className="font-sans">
      <Suspense fallback={<div className="p-10 text-center text-gray-500 font-bold">Loading Payment...</div>}>
        <CheckoutForm clientSecret={clientSecret} />
      </Suspense>
    </div>
  );
};
