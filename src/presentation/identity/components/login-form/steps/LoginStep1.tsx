import React from 'react';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { Mail, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { LoginStep1Props } from './LoginStep1.types';

export const LoginStep1: React.FC<LoginStep1Props> = ({ email, setEmail, onNext, errors = {} }) => {
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.login.email', { defaultValue: 'Email Address' })}
        </label>
        <div className="relative">
          <Input
            id="login-email-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="example@email.com"
            className={`pl-10 ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
          />
          <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
        {errors.email && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.email}</p>}
      </div>

      <Button
        id="login-next-button"
        type="submit"
        disabled={!email}
        className="w-full bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
      >
        {t('auth.login.next', { defaultValue: 'Continue' })}
        <ArrowRight size={18} />
      </Button>
    </form>
  );
};
