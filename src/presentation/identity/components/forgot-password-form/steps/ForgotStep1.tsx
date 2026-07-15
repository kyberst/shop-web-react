import React from 'react';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { Mail, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ForgotStep1Props } from './ForgotStep1.types';

export const ForgotStep1: React.FC<ForgotStep1Props> = ({
  email,
  setEmail,
  onNext,
  isSubmitting,
}) => {
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(e);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.emailAddress', { defaultValue: 'Email Address' })}
        </label>
        <div className="relative">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="example@email.com"
            className="pl-10"
          />
          <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || !email}
        className="w-full bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
      >
        {isSubmitting ? t('auth.forgot.sendingCode', { defaultValue: 'Sending...' }) : t('auth.forgot.sendCode', { defaultValue: 'Send Verification Code' })}
        {!isSubmitting && <ArrowRight size={18} />}
      </Button>
    </form>
  );
};
