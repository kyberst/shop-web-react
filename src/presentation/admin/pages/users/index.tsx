import React from 'react';
import { useUsersHook } from './users.hook';
import { AdminUsersView } from './users.view';

export const AdminUsersPage = () => {
  const props = useUsersHook();
  return <AdminUsersView {...props} />;
};
