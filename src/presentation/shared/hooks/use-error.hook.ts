import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { errorLogger } from '@/shared/errors/error-logger';
import { AppError } from '@/shared/errors/app-error';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useError = () => {
  const { shared } = useDependencies();
  const { useToastStore } = shared;
  const addToast = useToastStore(state => state.addToast);
  const { t } = useTranslation();

  const handleError = useCallback((error: Error | string | object, context?: string) => {
    let message = t('api.messages.UNKNOWN_ERROR');
    
    if (error instanceof AppError) {
      // Try to translate based on resultType or code
      const errorCode = error.resultType || error.code;
      const keys = [
        `auth.messages.${errorCode}`,
        `categories.messages.${errorCode}`,
        `products.messages.${errorCode}`,
        `orders.messages.${errorCode}`,
        `api.messages.${errorCode}`
      ];
      
      let translated = errorCode;
      for (const key of keys) {
        const tValue = t(key);
        if (tValue !== key) {
          translated = tValue;
          break;
        }
      }
      
      // If translation exists (not returning the key itself), use it
      message = translated !== errorCode ? translated : error.message;
    } else if (error instanceof Error) {
      message = error.message;
    } else if (typeof error === 'string') {
      message = error;
    }

    errorLogger.log(error instanceof Error ? error : new Error(String(error)), context);
    
    addToast(message, 'error');
  }, [addToast, t]);

  return { handleError };
};
