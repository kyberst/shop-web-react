import { errorReporterRegistry } from '../errors/error-reporter-registry';

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  context?: any;
  error?: Error;
}

export const logger = {
  info: (message: string, context?: any) => {
    console.log(`[${LogLevel.INFO}] ${message}`, context);
  },
  warn: (message: string, context?: any) => {
    console.warn(`[${LogLevel.WARN}] ${message}`, context);
  },
  error: (message: string, error?: Error, context?: any) => {
    console.error(`[${LogLevel.ERROR}] ${message}`, { error, context });
    errorReporterRegistry.captureException(error || new Error(message), {
      message,
      context,
    });
  },
};

