import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ForgotPasswordForm } from '@/presentation/identity/components/forgot-password-form';

import { ForgotPasswordViewProps } from './forgot-password-view.types';

/**
 * View for the ForgotPassword page
 */
export const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({ t }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F3F7] p-6 relative">
      <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#FF6A00] transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        {t('auth.backToHome')}
      </Link>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-[400px] w-full bg-white rounded-xl shadow-sm border border-gray-200 p-8"
      >
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-extrabold text-[#FF6A00] tracking-tighter inline-block mb-6">
            {t('header.appName')}<span className="text-gray-900 text-sm font-medium tracking-normal">{t('header.appSuffix')}</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('auth.forgotPasswordTitle')}</h1>
          <p className="text-sm text-gray-500">{t('auth.recoveryLinkSent')}</p>
        </div>
        <ForgotPasswordForm />
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col gap-3 text-center text-sm font-medium">
          <Link to="/login" className="text-gray-600 hover:text-[#FF6A00] transition-colors">
            {t('auth.backToSignIn')}
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
