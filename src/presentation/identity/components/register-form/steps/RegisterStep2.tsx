import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { Lock, ArrowLeft, ArrowRight } from 'lucide-react';
import { PasswordStrengthCard } from '@/presentation/identity/components/password-strength-card.component';
import { RegisterStep2Props } from './RegisterStep2.types';
import { RegisterFormData } from '../register-form.hook';

export const RegisterStep2: React.FC<RegisterStep2Props> = ({
  passwordAnalysis,
  onNext,
  onBack,
  t,
}) => {
  const { register, watch, formState: { errors } } = useFormContext<RegisterFormData>();
  const password = watch('password');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.register.password', { defaultValue: 'Secure Password' })}
        </label>
        <div className="relative">
          <Input
            type="password"
            {...register('password')}
            required
            placeholder="••••••••"
            className={`pl-10 ${errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
            autoFocus
          />
          <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
        {errors.password && <p className="text-red-500 text-[10px] mt-1 font-bold">{t(errors.password.message as string, { defaultValue: errors.password.message as string })}</p>}
      </div>

      <PasswordStrengthCard
        password={password || ''}
        passwordAnalysis={passwordAnalysis}
        t={t}
      />

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-1.5 px-4 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold text-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> {t('auth.back', { defaultValue: 'Back' })}
        </button>
        <Button
          type="submit"
          className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {t('auth.continue', { defaultValue: 'Continue' })}
          <ArrowRight size={18} />
        </Button>
      </div>
    </form>
  );
};
