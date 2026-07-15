export const ROLES = {
  ADMIN: 'admin',
  SELLER: 'seller',
  CUSTOMER: 'customer',
};

export const hasRole = (userRole: string | undefined, roles: string[]): boolean => {
  if (!userRole) return false;
  return roles.includes(userRole);
};
