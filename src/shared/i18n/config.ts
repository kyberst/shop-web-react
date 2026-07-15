import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from './locales/en/common.json';
import enAuth from './locales/en/auth.json';
import enStore from './locales/en/store.json';
import enAdminCommon from './locales/en/admin/common.json';
import enMessagesCommon from './locales/en/messages/common.json';

import esCommon from './locales/es/common.json';
import esAuth from './locales/es/auth.json';
import esStore from './locales/es/store.json';
import esAdminCommon from './locales/es/admin/common.json';
import esMessagesCommon from './locales/es/messages/common.json';

const enTranslation = {
  ...enCommon,
  ...enStore,
  auth: {
    ...enAuth.auth
  },
  admin: {
    ...enAdminCommon
  },
  ...enMessagesCommon
};

const esTranslation = {
  ...esCommon,
  ...esStore,
  auth: {
    ...esAuth.auth
  },
  admin: {
    ...esAdminCommon
  },
  ...esMessagesCommon
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslation
      },
      es: {
        translation: esTranslation
      }
    },
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
