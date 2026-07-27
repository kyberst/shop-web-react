import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './app/index.tsx';
import './index.css';
import './presentation/i18n/setup';
import { registerToastHandler } from './shared/utils/toast-emitter';
import { useToastStoreRaw } from './infrastructure/store/toast.store';

registerToastHandler((message, type) => {
  useToastStoreRaw.getState().addToast(message, type);
});

import { SentryErrorReporter } from './infrastructure/monitoring/sentry-reporter';
import { errorReporterRegistry } from './shared/errors/error-reporter-registry';

const sentryDsn = import.meta.env.VITE_SENTRY_DSN as string;
const sentryReporter = new SentryErrorReporter(sentryDsn);
errorReporterRegistry.register(sentryReporter);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
