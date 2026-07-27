import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LoginStep2Props } from './LoginStep2.types';
import { LoginFormData } from '../login-form.hook';

export const LoginStep2: React.FC<LoginStep2Props> = ({
  onSubmit,
  onBack,
  isSubmitting,
  t,
}) => {
  const { register, formState: { errors }, watch } = useFormContext<LoginFormData>();
  const email = watch('email');
  const password = watch('password');

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
          {t('auth.login.enterPasswordTitle', { defaultValue: 'Enter Password' })}
        </h2>
        <p className="text-gray-500 font-medium">
          {t('auth.login.signingInAs', { defaultValue: 'Signing in as' })} <span className="font-bold text-gray-900">{email}</span>
        </p>
      </div>

      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="block text-sm font-semibold text-gray-700">
            {t('auth.login.password', { defaultValue: 'Password' })}
          </label>
          <Link
            to="/forgot-password"
            className="text-sm font-bold text-[#FF6A00] hover:text-[#E55F00] transition-colors"
          >
            {t('auth.login.forgotPassword', { defaultValue: 'Forgot password?' })}
          </Link>
        </div>
        <div className="relative">
          <Input
            id="login-password-input"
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

      <div className="flex gap-3">
        <button
          id="login-back-button"
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-1.5 px-4 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold text-sm transition-colors cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft size={16} /> {t('auth.back', { defaultValue: 'Back' })}
        </button>
        <Button
          id="login-submit-button"
          type="submit"
          disabled={isSubmitting || !password}
          className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          {isSubmitting ? t('auth.login.signingIn', { defaultValue: 'Signing in...' }) : t('auth.login.submit', { defaultValue: 'Sign In' })}
        </Button>
      </div>
    </form>
  );
};
