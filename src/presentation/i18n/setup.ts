import i18n from '@/shared/i18n/config';

import enStore from './en/store.json';
import esStore from './es/store.json';

import enAdminDashboard from './en/dashboard.json';
import enAdminProducts from './en/products.json';
import enAdminCategories from './en/categories.json';
import enAdminOrders from './en/orders.json';
import enAdminCommon from './en/common.json';

import enMessagesAuth from './en/auth.json';
import enMessagesCategories from './en/categories.json';
import enMessagesProducts from './en/products.json';
import enMessagesOrders from './en/orders.json';

import esAdminDashboard from './es/dashboard.json';
import esAdminProducts from './es/products.json';
import esAdminCategories from './es/categories.json';
import esAdminOrders from './es/orders.json';
import esAdminCommon from './es/common.json';

import esMessagesAuth from './es/auth.json';
import esMessagesCategories from './es/categories.json';
import esMessagesProducts from './es/products.json';
import esMessagesOrders from './es/orders.json';

i18n.addResourceBundle('en', 'translation', {
  ...enStore,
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
    ...enAdminOrders,
    ...enAdminCommon
  }
}, true, true);

i18n.addResourceBundle('es', 'translation', {
  ...esStore,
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
    ...esAdminOrders,
    ...esAdminCommon
  }
}, true, true);

export default i18n;
