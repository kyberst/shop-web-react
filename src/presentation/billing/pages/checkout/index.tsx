import React from 'react';
import { useCheckout } from './checkout.hook';
import { CheckoutView } from './checkout.view';

/**
 * Controller for the Checkout page
 */
export const CheckoutPage: React.FC = () => {
  const logic = useCheckout();
  return <CheckoutView {...logic} />;
};

export default CheckoutPage;
