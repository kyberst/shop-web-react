import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useLogin = () => {
  const { useAuthStore } = useDependencies();
  const { t } = useTranslation();
  const user = useAuthStore((s: any) => s.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const searchParams = new URLSearchParams(window.location.search);
      const redirect = searchParams.get('redirect');

      if (user.role === 'user') {
        navigate('/admin/orders');
      } else {
        navigate(redirect || '/');
      }
    }
  }, [user, navigate]);

  return {
    t,
  };
};
