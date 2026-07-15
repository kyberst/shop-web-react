import React from 'react';
import { useLogin } from './login.hook';
import { LoginView } from './login.view';

export const LoginPage = () => {
  const { t } = useLogin();
  return <LoginView t={t} />;
};

export default LoginPage;
