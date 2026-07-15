import React from 'react';
import { useToast } from './toast.hook';
import { ToastView } from './toast.view';

/**
 * Controller for the Toast organism
 */
export const ToastContainer: React.FC = () => {
  const logic = useToast();
  return <ToastView {...logic} />;
};

export default ToastContainer;
