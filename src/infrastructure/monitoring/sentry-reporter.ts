import * as Sentry from '@sentry/react';
import { IErrorReporter } from '@/shared/errors/error-reporter.interface';

const SENSITIVE_KEYS = [
  'password', 'passwd', 'secret', 'token', 'jwt', 'auth', 
  'authorization', 'card', 'cvv', 'cc', 'ssn', 'pin', 'key', 
  'credentials', 'email', 'phone'
];

function scrubValue(val: any): any {
  if (val === null || val === undefined) return val;
  if (typeof val === 'string') {
    if (/^[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*$/.test(val)) {
      return '[SCRUBBED_JWT_TOKEN]';
    }
    if (/\b(?:\d[ -]*?){13,19}\b/.test(val)) {
      return '[SCRUBBED_CREDIT_CARD]';
    }
    return val;
  }
  if (Array.isArray(val)) {
    return val.map(scrubValue);
  }
  if (typeof val === 'object') {
    const scrubbedObj: Record<string, any> = {};
    for (const key in val) {
      if (Object.prototype.hasOwnProperty.call(val, key)) {
        const lowerKey = key.toLowerCase();
        const isSensitive = SENSITIVE_KEYS.some(sensitiveKey => lowerKey.includes(sensitiveKey));
        if (isSensitive) {
          scrubbedObj[key] = '[SCRUBBED]';
        } else {
          scrubbedObj[key] = scrubValue(val[key]);
        }
      }
    }
    return scrubbedObj;
  }
  return val;
}

function scrubEvent(event: any): any {
  if (event.request) {
    if (event.request.headers) {
      event.request.headers = scrubValue(event.request.headers);
    }
    if (event.request.data) {
      event.request.data = scrubValue(event.request.data);
    }
    if (event.request.url) {
      try {
        const urlObj = new URL(event.request.url);
        let changed = false;
        urlObj.searchParams.forEach((_: string, key: string) => {
          const lowerKey = key.toLowerCase();
          const isSensitive = SENSITIVE_KEYS.some(sensitiveKey => lowerKey.includes(sensitiveKey));
          if (isSensitive) {
            urlObj.searchParams.set(key, '[SCRUBBED]');
            changed = true;
          }
        });
        if (changed) {
          event.request.url = urlObj.toString();
        }
      } catch {
        // Relative URL, ignore query param scrubbing
      }
    }
  }
  if (event.extra) {
    event.extra = scrubValue(event.extra);
  }
  if (event.breadcrumbs) {
    event.breadcrumbs = event.breadcrumbs.map((b: any) => {
      if (b.data) {
        b.data = scrubValue(b.data);
      }
      return b;
    });
  }
  return event;
}

export class SentryErrorReporter implements IErrorReporter {
  constructor(dsn?: string) {
    if (dsn) {
      Sentry.init({
        dsn,
        environment: import.meta.env.MODE || 'development',
        sendDefaultPii: false,
        beforeSend(event) {
          return scrubEvent(event);
        },
        tracesSampleRate: import.meta.env.PROD ? 0.2 : 1.0,
      });
    }
  }

  captureException(error: Error, context?: Record<string, any>): void {
    Sentry.captureException(error, {
      extra: context,
    });
  }

  captureMessage(message: string, context?: Record<string, any>): void {
    Sentry.captureMessage(message, {
      extra: context,
    });
  }
}
