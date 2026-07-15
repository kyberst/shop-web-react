import React from 'react';
import { useRegister } from './register.hook';
import { RegisterView } from './register.view';

export const RegisterPage = () => {
  const { t } = useRegister();
  return <RegisterView t={t} />;
};

export default RegisterPage;
