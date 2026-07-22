import { AppError } from '@/shared/errors/app-error';

export const translateChatError = (error: any, t: (key: string, options?: any) => string): string => {
  if (error instanceof AppError || (error && typeof error === 'object' && error.name === 'AppError')) {
    const errorCode = error.resultType || error.code;
    const keys = [
      `api.messages.${errorCode}`,
      `admin.ai.errors.${errorCode}`
    ];
    
    let translated = errorCode;
    for (const key of keys) {
      const tValue = t(key);
      if (tValue !== key) {
        translated = tValue;
        break;
      }
    }
    
    if (translated !== errorCode) {
      return translated;
    }
  }
  return t('api.messages.UNKNOWN_ERROR', { defaultValue: 'An unexpected error occurred. Please try again later.' });
};
