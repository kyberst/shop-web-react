import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';

/**
 * Logic fragment to get status icon
 */
export const getStatusIcon = (status: string) => {
  if (status === 'Pending' || status === 'Shipped') {
    return React.createElement(Clock, { size: 12, className: "mr-1 shrink-0" });
  }
  if (status === 'Delivered') {
    return React.createElement(CheckCircle, { size: 12, className: "mr-1 shrink-0" });
  }
  return null;
};
