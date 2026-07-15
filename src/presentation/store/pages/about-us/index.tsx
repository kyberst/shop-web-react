import React from 'react';
import { useAboutUs } from './about-us.hook';
import { AboutUsView } from './about-us.view';

/**
 * Controller for the About Us page
 */
export const AboutUsPage: React.FC = () => {
  const logic = useAboutUs();
  return <AboutUsView {...logic} />;
};

export default AboutUsPage;
