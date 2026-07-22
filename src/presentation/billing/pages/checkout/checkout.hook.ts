import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';
import { logger } from '@/shared/utils/logger';
import { PaymentIntentItemDto } from '@/application/dtos/request/billing/create-payment-intent.request.dto';

/**
 * Hook to manage the Checkout page logic
 */
export const useCheckout = () => {
  const { t } = useTranslation();
  const { sales } = useDependencies();
  const { useCartStore, createPaymentIntentUseCase } = sales;
  const { items } = useCartStore();
  const [clientSecret, setClientSecret] = useState<string>('pi_mock_secret_123');

  useEffect(() => {
    let active = true;
    const fetchSecret = async () => {
      if (!items || items.length === 0) return;
      try {
        const paymentItems: PaymentIntentItemDto[] = items.map((item) => ({
          price: Number(item.price),
          quantity: Number(item.quantity),
        }));

        const response = await createPaymentIntentUseCase.execute(paymentItems);

        if (active && response && response.clientSecret) {
          setClientSecret(response.clientSecret);
        }
      } catch (err) {
        logger.error('Error fetching payment intent, using mock fallback', err instanceof Error ? err : new Error(String(err)));
      }
    };

    fetchSecret();

    return () => {
      active = false;
    };
  }, [items, createPaymentIntentUseCase]);

  return {
    t,
    clientSecret,
  };
};

