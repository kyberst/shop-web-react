import React from 'react';
import { Check, Shield, ShieldCheck, ShieldAlert } from 'lucide-react';

import { PasswordStrengthCardProps } from './password-strength-card.types';

export const PasswordStrengthCard: React.FC<PasswordStrengthCardProps> = ({
  password,
  passwordAnalysis,
  t,
}) => {
  if (!password) return null;

  const isLengthValid = password.length >= 8;
  const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const isNotCommon =
    password.length > 0 &&
    !passwordAnalysis.errors.includes(t('auth.messages.commonPassword', { defaultValue: 'Password is too common or easy to guess' })) &&
    !passwordAnalysis.errors.includes(t('auth.messages.usernameInPassword', { defaultValue: 'Password cannot contain your email username' }));

  const getStrengthConfig = () => {
    switch (passwordAnalysis.status) {
      case 'weak':
        return {
          width: 'w-1/4',
          color: 'bg-red-500',
          text: t('auth.strength.weak'),
          textColor: 'text-red-600',
          icon: ShieldAlert,
        };
      case 'medium':
        return {
          width: 'w-2/4',
          color: 'bg-amber-500',
          text: t('auth.strength.medium'),
          textColor: 'text-amber-600',
          icon: Shield,
        };
      case 'strong':
        return {
          width: 'w-3/4',
          color: 'bg-emerald-500',
          text: t('auth.strength.strong'),
          textColor: 'text-emerald-600',
          icon: ShieldCheck,
        };
      case 'very-strong':
        return {
          width: 'w-full',
          color: 'bg-emerald-600',
          text: t('auth.strength.veryStrong'),
          textColor: 'text-emerald-700',
          icon: ShieldCheck,
        };
    }
  };

  const strength = getStrengthConfig();
  const StrengthIcon = strength.icon;

  const requirements = [
    { label: t('auth.requirements.length'), met: isLengthValid },
    { label: t('auth.requirements.mixedCase'), met: hasMixedCase },
    { label: t('auth.requirements.number'), met: hasNumber },
    { label: t('auth.requirements.special'), met: hasSymbol },
    { label: t('auth.requirements.noCommon'), met: isNotCommon },
  ];

  return (
    <div className="bg-gray-50/50 border border-gray-100 rounded-xl p-3.5 space-y-3 transition-all">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-400">
        <span className="flex items-center gap-1">
          <StrengthIcon size={14} className={strength.textColor} />
          {t('auth.passwordStrength')}
        </span>
        <span className={`font-extrabold ${strength.textColor}`}>{strength.text}</span>
      </div>

      <div className="h-1.5 w-full bg-gray-200/60 rounded-full overflow-hidden flex">
        <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300 rounded-full`} />
      </div>

      <div className="pt-1.5 border-t border-gray-100/80 space-y-2">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
          {t('auth.requirements.title')}
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {requirements.map((req, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-gray-600">
              {req.met ? (
                <Check size={14} className="text-emerald-500 shrink-0" />
              ) : (
                <div className="w-1.5 h-1.5 rounded-full bg-gray-300 shrink-0 mx-1" />
              )}
              <span className={req.met ? 'text-gray-900 line-through decoration-gray-300/60 font-bold' : ''}>
                {req.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
