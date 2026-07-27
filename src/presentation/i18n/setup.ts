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

function deepMerge(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      if (!target[key] || typeof target[key] !== 'object') {
        target[key] = {};
      }
      deepMerge(target[key] as Record<string, unknown>, source[key] as Record<string, unknown>);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

function buildBundle(
  store: Record<string, unknown>,
  dashboard: Record<string, unknown>,
  products: Record<string, unknown>,
  categories: Record<string, unknown>,
  orders: Record<string, unknown>,
  common: Record<string, unknown>,
  messagesAuth: Record<string, unknown>,
  messagesCat: Record<string, unknown>,
  messagesProd: Record<string, unknown>,
  messagesOrd: Record<string, unknown>
): Record<string, unknown> {
  const root: Record<string, unknown> = {};

  deepMerge(root, store);
  deepMerge(root, common);
  deepMerge(root, messagesAuth);
  deepMerge(root, messagesCat);
  deepMerge(root, messagesProd);
  deepMerge(root, messagesOrd);

  const adminObj: Record<string, unknown> = {};
  deepMerge(adminObj, dashboard);
  deepMerge(adminObj, products);
  deepMerge(adminObj, categories);
  deepMerge(adminObj, orders);
  deepMerge(adminObj, common);

  if ((products as Record<string, Record<string, unknown>>)?.products?.productForm) {
    deepMerge(adminObj, { productForm: (products as Record<string, Record<string, unknown>>).products.productForm });
  }

  deepMerge(root, { admin: adminObj });

  return root;
}

const enResource = buildBundle(
  enStore as Record<string, unknown>,
  enAdminDashboard as Record<string, unknown>,
  enAdminProducts as Record<string, unknown>,
  enAdminCategories as Record<string, unknown>,
  enAdminOrders as Record<string, unknown>,
  enAdminCommon as Record<string, unknown>,
  enMessagesAuth as Record<string, unknown>,
  enMessagesCategories as Record<string, unknown>,
  enMessagesProducts as Record<string, unknown>,
  enMessagesOrders as Record<string, unknown>
);

const esResource = buildBundle(
  esStore as Record<string, unknown>,
  esAdminDashboard as Record<string, unknown>,
  esAdminProducts as Record<string, unknown>,
  esAdminCategories as Record<string, unknown>,
  esAdminOrders as Record<string, unknown>,
  esAdminCommon as Record<string, unknown>,
  esMessagesAuth as Record<string, unknown>,
  esMessagesCategories as Record<string, unknown>,
  esMessagesProducts as Record<string, unknown>,
  esMessagesOrders as Record<string, unknown>
);

i18n.addResourceBundle('en', 'translation', enResource, true, true);
i18n.addResourceBundle('es', 'translation', esResource, true, true);

export default i18n;
