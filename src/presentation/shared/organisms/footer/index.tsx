import React from 'react';
import { useFooter } from './footer.hook';
import { FooterView } from './footer.view';

/**
 * Controller for the Footer organism
 */
export const Footer: React.FC = () => {
  const logic = useFooter();
  return <FooterView {...logic} />;
};

export default Footer;
