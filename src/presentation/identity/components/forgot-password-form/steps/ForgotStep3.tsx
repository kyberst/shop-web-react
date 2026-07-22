import React, { useState, useMemo } from 'react';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { Check, ArrowLeft, AlertCircle } from 'lucide-react';
import { ValidatorService } from '@/shared/validation/validator.service';
import { PasswordStrengthCard } from '@/presentation/identity/components/password-strength-card.component';

import { ForgotStep3Props } from './ForgotStep3.types';

export const ForgotStep3: React.FC<ForgotStep3Props> = ({
  email,
  onBack,
  onSubmit,
  isSubmitting,
  t,
}) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [hasInteractedConfirm, setHasInteractedConfirm] = useState(false);

  const passwordAnalysis = useMemo(() => {
    return ValidatorService.checkPasswordStrength(password, email);
  }, [password, email]);

  const matches = confirmPassword === password && confirmPassword.length > 0;
  const showMatchError = hasInteractedConfirm && !matches && confirmPassword.length > 0;
  const isFormValid = passwordAnalysis.isValid && matches;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onSubmit(password);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.forgot.newPassword')}
        </label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="••••••••"
        />
      </div>

      <PasswordStrengthCard
        password={password}
        passwordAnalysis={passwordAnalysis}
        t={t}
      />

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.forgot.confirmNewPassword')}
        </label>
        <Input
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setHasInteractedConfirm(true);
          }}
          required
          placeholder={t('auth.forgot.reEnterNew')}
        />
      </div>

      {confirmPassword && (
        <div className={`p-3 rounded-xl border flex items-center gap-2 transition-all ${
          matches
            ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
            : showMatchError
              ? 'bg-red-50 border-red-100 text-red-700'
              : 'bg-gray-50 border-gray-100 text-gray-500'
        }`}>
          {matches ? (
            <>
              <Check size={16} className="shrink-0 text-emerald-600" />
              <span className="text-xs font-bold">{t('auth.passwordsMatch')}</span>
            </>
          ) : (
            <>
              <AlertCircle size={16} className={`shrink-0 ${showMatchError ? 'text-red-600' : 'text-gray-400'}`} />
              <span className="text-xs font-semibold">
                {showMatchError ? t('auth.passwordsDoNotMatch') : t('auth.pleaseTypeAgain')}
              </span>
            </>
          )}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center justify-center gap-1.5 px-4 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold text-sm transition-colors cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft size={16} /> {t('auth.back')}
        </button>
        <Button
          type="submit"
          disabled={isSubmitting || !isFormValid}
          className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          {isSubmitting ? t('auth.forgot.updating') : t('auth.forgot.updateBtn')}
        </Button>
      </div>
    </form>
  );
};
