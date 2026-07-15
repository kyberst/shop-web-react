import React from 'react';
import { MainLayout } from '@/presentation/shared/templates/main.layout';

import { AboutUsViewProps } from './about-us-view.types';

/**
 * Presentation component for the About Us page
 */
export const AboutUsView: React.FC<AboutUsViewProps> = ({ t }) => {
  return (
    <MainLayout>
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 font-sans">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{t('aboutUs.title', { defaultValue: 'About Us' })}</h1>
        <div className="prose max-w-none text-gray-600">
          <p className="mb-4">
            {t('aboutUs.description', { defaultValue: 'Welcome to AliShop. We are dedicated to providing you with the best products and customer service.' })}
          </p>
        </div>
      </div>
    </MainLayout>
  );
};
