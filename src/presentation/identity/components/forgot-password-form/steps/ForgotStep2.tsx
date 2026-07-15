import React, { useState } from 'react';
import { Input } from '@/presentation/shared/atoms/input';
import { Button } from '@/presentation/shared/atoms/button';
import { ArrowLeft, KeyRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ForgotStep2Props } from './ForgotStep2.types';

export const ForgotStep2: React.FC<ForgotStep2Props> = ({
  email,
  onNext,
  onBack,
}) => {
  const [code, setCode] = useState('');
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(code);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-sm text-gray-600 mb-4 bg-orange-50 p-3 rounded-lg border border-orange-100">
        {t('auth.forgot.codeSentTo', { defaultValue: 'We sent a 6-digit code to' })} <span className="font-bold">{email}</span>.
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          {t('auth.forgot.verifyCode', { defaultValue: 'Verify Code' })}
        </label>
        <div className="relative">
          <Input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            placeholder={t('auth.forgot.enterCode', { defaultValue: 'Enter 6-digit Code' })}
            className="pl-10"
            maxLength={6}
          />
          <KeyRound size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center justify-center gap-1.5 px-4 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold text-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> {t('auth.back', { defaultValue: 'Back' })}
        </button>
        <Button
          type="submit"
          disabled={code.length < 6}
          className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-2.5 rounded-xl font-bold transition-all disabled:opacity-50"
        >
          {t('auth.forgot.verifyCode', { defaultValue: 'Verify Code' })}
        </Button>
      </div>
    </form>
  );
};
