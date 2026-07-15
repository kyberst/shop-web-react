import React from 'react';
import { usePrivacy } from './privacy.hook';
import { PrivacyView } from './privacy.view';

/**
 * Controller for the Privacy page
 */
export const PrivacyPage: React.FC = () => {
  const logic = usePrivacy();
  return <PrivacyView {...logic} />;
};

export default PrivacyPage;
