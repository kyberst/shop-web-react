import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/presentation/shared/atoms/button';
import { ArrowLeft } from 'lucide-react';
import { RegisterStep3Props } from './RegisterStep3.types';
import { RegisterFormData } from '../register-form.hook';

export const RegisterStep3: React.FC<RegisterStep3Props> = ({
  onBack,
  onSubmit,
  isSubmitting,
  t,
}) => {
  const { register, watch, formState: { errors } } = useFormContext<RegisterFormData>();
  const agreed = watch('agreed');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (agreed) onSubmit(e);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-700">
        <h4 className="font-bold text-gray-900 mb-2">{t('auth.register.termsTitle', { defaultValue: 'Terms and Conditions' })}</h4>
        <p className="mb-4">
          {t('auth.register.termsDesc', { defaultValue: 'By creating an account, you agree to our Terms of Service and Privacy Policy. You also agree to receive emails regarding your orders and account updates.' })}
        </p>
        <label className="flex items-start gap-2 cursor-pointer text-sm font-semibold text-gray-700 select-none">
          <input
            type="checkbox"
            {...register('agreed')}
            className={`mt-0.5 rounded border-gray-300 text-[#FF6A00] focus:ring-[#FF6A00] ${errors.agreed ? 'border-red-500' : ''}`}
          />
          {t('auth.register.agreeTerms', { defaultValue: 'I agree to the Terms of Service and Privacy Policy' })}
        </label>
        {errors.agreed && <p className="text-red-500 text-[10px] mt-1 font-bold">{t(errors.agreed.message as string, { defaultValue: errors.agreed.message as string })}</p>}
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-1.5 px-4 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold text-sm transition-colors cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft size={16} /> {t('auth.back', { defaultValue: 'Back' })}
        </button>
        <Button
          type="submit"
          disabled={!agreed || isSubmitting}
          className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          {isSubmitting ? t('auth.register.creatingAccount', { defaultValue: 'Creating Account...' }) : t('auth.register.createAccount', { defaultValue: 'Create Account' })}
        </Button>
      </div>
    </form>
  );
};
