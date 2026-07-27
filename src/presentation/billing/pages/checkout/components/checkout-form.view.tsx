import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';
import { ArrowLeft } from 'lucide-react';
import { processOrderCreation } from '../logic/order-submit.helper';

import { CheckoutFormProps } from './checkout-form.types';
import { EmptyState } from './empty-state.component';
import { ShippingForm } from './shipping-form.component';
import { OrderSummary } from './order-summary.component';
import { PaymentSection } from './payment-section.view';

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ clientSecret }) => {
  const { auth, sales, shared } = useDependencies();
  const { cartStore, orderStore, checkoutUseCase } = sales;
  const { authStore } = auth;
  const { toastStore } = shared;
  const { t } = useTranslation();
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const items = cartStore.useItems();
  const total = cartStore.useTotal();
  const { clearCart } = cartStore.useActions();
  const { addOrder } = orderStore.useActions();
  const user = authStore.useUser();
  const navigate = useNavigate();
  const { addToast } = toastStore.useActions();
  
  const getTotal = () => total;

  // Shipping form state
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('United States');

  if (items.length === 0) {
    return <EmptyState t={t} />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);
    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    let stripeError: any = null;
    let paymentIntent: any = null;

    if (clientSecret === 'mock_client_secret' || clientSecret.startsWith('pi_mock_')) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      paymentIntent = { status: 'succeeded' };
    } else {
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: { name, email },
        }
      });
      stripeError = result.error;
      paymentIntent = result.paymentIntent;
    }

    if (stripeError) {
      setError(stripeError.message ?? t('checkout.messages.errorOccurred'));
      addToast(stripeError.message ?? t('checkout.messages.paymentFailed'), 'error');
      setProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      try {
        await processOrderCreation({
          name,
          email,
          address,
          city,
          zip,
          country,
          user,
          items,
          getTotal,
          addOrder,
          checkoutUseCase,
        });
        
        clearCart();
        addToast(t('checkout.messages.paymentSuccess', { defaultValue: 'Payment successful!' }), 'success');
        navigate('/admin/orders');
      } catch (err: any) {
        setError(t('checkout.messages.errorOccurred'));
        setProcessing(false);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full font-sans">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/cart" className="text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {t('checkout.pageTitle', { defaultValue: 'Checkout' })}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <ShippingForm
            t={t}
            name={name} setName={setName}
            email={email} setEmail={setEmail}
            address={address} setAddress={setAddress}
            city={city} setCity={setCity}
            zip={zip} setZip={setZip}
            country={country} setCountry={setCountry}
          />

          <PaymentSection
            t={t}
            stripe={stripe}
            processing={processing}
            error={error}
          />
        </div>

        <div className="lg:col-span-1">
          <OrderSummary t={t} items={items} getTotal={getTotal} />
        </div>
      </form>
    </div>
  );
};
