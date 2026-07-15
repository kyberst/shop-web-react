import i18n from '@/shared/i18n/config';

import enAdminDashboard from '../admin/dashboard/i18n/en/dashboard.json';
import enAdminProducts from '../admin/products/i18n/en/products.json';
import enAdminCategories from '../admin/categories/i18n/en/categories.json';
import enAdminOrders from '../admin/orders/i18n/en/orders.json';

import enMessagesAuth from '../identity/i18n/en/auth.json';
import enMessagesCategories from '../admin/categories/i18n/en/categories.json';
import enMessagesProducts from '../admin/products/i18n/en/products.json';
import enMessagesOrders from '../admin/orders/i18n/en/orders.json';

import esAdminDashboard from '../admin/dashboard/i18n/es/dashboard.json';
import esAdminProducts from '../admin/products/i18n/es/products.json';
import esAdminCategories from '../admin/categories/i18n/es/categories.json';
import esAdminOrders from '../admin/orders/i18n/es/orders.json';

import esMessagesAuth from '../identity/i18n/es/auth.json';
import esMessagesCategories from '../admin/categories/i18n/es/categories.json';
import esMessagesProducts from '../admin/products/i18n/es/products.json';
import esMessagesOrders from '../admin/orders/i18n/es/orders.json';

i18n.addResourceBundle('en', 'translation', {
  auth: {
    ...enMessagesAuth.auth
  },
  categories: {
    ...enAdminCategories.categories,
    ...enMessagesCategories.categories
  },
  products: {
    ...enAdminProducts.products,
    ...enMessagesProducts.products
  },
  orders: {
    ...enAdminOrders.orders,
    ...enMessagesOrders.orders
  },
  admin: {
    ...enAdminDashboard,
    ...enAdminProducts,
    ...enAdminCategories,
    ...enAdminOrders
  }
}, true, true);

i18n.addResourceBundle('es', 'translation', {
  auth: {
    ...esMessagesAuth.auth
  },
  categories: {
    ...esAdminCategories.categories,
    ...esMessagesCategories.categories
  },
  products: {
    ...esAdminProducts.products,
    ...esMessagesProducts.products
  },
  orders: {
    ...esAdminOrders.orders,
    ...esMessagesOrders.orders
  },
  admin: {
    ...esAdminDashboard,
    ...esAdminProducts,
    ...esAdminCategories,
    ...esAdminOrders
  }
}, true, true);

export default i18n;
