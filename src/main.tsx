import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './app/index.tsx';
import './index.css';
import './presentation/i18n/setup';
import { registerHandlers } from './infrastructure/cqrs-registration';

registerHandlers();

import { SentryErrorReporter } from './infrastructure/monitoring/sentry-reporter';
import { errorReporterRegistry } from './shared/errors/error-reporter-registry';

const sentryDsn = import.meta.env.VITE_SENTRY_DSN;
const sentryReporter = new SentryErrorReporter(sentryDsn);
errorReporterRegistry.register(sentryReporter);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

