import React from 'react';
import { useCart } from './cart.hook';
import { CartView } from './cart.view';

/**
 * Controller for the Cart page
 */
export const CartPage: React.FC = () => {
  const logic = useCart();
  return <CartView {...logic} />;
};

export default CartPage;
