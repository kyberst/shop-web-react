import { errorReporterRegistry } from '@/shared/errors/error-reporter-registry';

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  context?: unknown;
  error?: Error;
}

export const logger = {
  info: (message: string, context?: Record<string, any>) => {
    console.log(`[${LogLevel.INFO}] ${message}`, context);
  },
  warn: (message: string, context?: Record<string, any>) => {
    console.warn(`[${LogLevel.WARN}] ${message}`, context);
  },
  error: (message: string, error?: Error, context?: Record<string, any>) => {
    console.error(`[${LogLevel.ERROR}] ${message}`, { error, context });
    errorReporterRegistry.captureException(error || new Error(message), {
      message,
      context,
    });
  },
};

