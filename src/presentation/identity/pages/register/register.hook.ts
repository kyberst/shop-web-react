import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useRegister = () => {
  const { auth } = useDependencies();
  const { useAuthStore } = auth;
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const searchParams = new URLSearchParams(window.location.search);
      const redirect = searchParams.get('redirect');
      navigate(redirect || '/');
    }
  }, [user, navigate]);

  return {
    t,
  };
};
