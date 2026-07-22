import React from 'react';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { ArrowLeft } from 'lucide-react';
import { PasswordStrengthCard } from '@/presentation/identity/components/password-strength-card.component';

import { RegisterStep2Props } from './RegisterStep2.types';

export const RegisterStep2: React.FC<RegisterStep2Props> = ({
  password,
  setPassword,
  passwordAnalysis,
  onNext,
  onBack,
  t,
  errors = {},
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordAnalysis.isValid) onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.passwordSetup')}
        </label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="••••••••"
          className={errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
        />
        {errors.password && <p className="text-red-500 text-[10px] mt-1 font-bold">{errors.password}</p>}
      </div>

      <PasswordStrengthCard
        password={password}
        passwordAnalysis={passwordAnalysis}
        t={t}
      />

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-1.5 px-4 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold text-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> {t('auth.back')}
        </button>
        <Button
          type="submit"
          disabled={!passwordAnalysis.isValid}
          className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          {t('auth.continue')}
        </Button>
      </div>
    </form>
  );
};
