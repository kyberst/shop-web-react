export const MENU_KEY_TO_PATH: Record<string, string> = {
  'dashboard': '/admin',
  'products': '/admin/products',
  'categories': '/admin/categories',
  'orders': '/admin/orders',
  'ai-assistant': '/admin/ai-assistant',
};

export const PATH_TO_MENU_KEY: Record<string, string> = {
  '/admin': 'dashboard',
  '/admin/products': 'products',
  '/admin/categories': 'categories',
  '/admin/orders': 'orders',
  '/admin/ai-assistant': 'ai-assistant',
};
