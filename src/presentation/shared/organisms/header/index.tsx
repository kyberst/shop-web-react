import React from 'react';
import { useHeader } from './header.hook';
import { HeaderView } from './header.view';

/**
 * Controller for the Header organism
 */
export const Header: React.FC = () => {
  const logic = useHeader();
  return <HeaderView {...logic} />;
};

export default Header;
