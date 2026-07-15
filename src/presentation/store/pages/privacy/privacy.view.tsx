import React from 'react';
import { MainLayout } from '@/presentation/shared/templates/main.layout';

import { PrivacyViewProps } from './privacy-view.types';

/**
 * Presentation component for the Privacy page
 */
export const PrivacyView: React.FC<PrivacyViewProps> = ({ t }) => {
  return (
    <MainLayout>
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 font-sans">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{t('privacy.title', { defaultValue: 'Privacy Policy' })}</h1>
        <div className="prose max-w-none text-gray-600">
          <p className="mb-4">
            {t('privacy.description', { defaultValue: 'Your privacy is important to us. This privacy policy explains how we collect and use your data.' })}
          </p>
        </div>
      </div>
    </MainLayout>
  );
};
