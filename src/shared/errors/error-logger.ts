import { errorReporterRegistry } from './error-reporter-registry';

export const errorLogger = {
  log: (error: Error, context?: string) => {
    console.error(`[Error][${context || 'Global'}]:`, error);
    errorReporterRegistry.captureException(error, {
      context: context || 'Global',
    });
  },
  
  logMessage: (message: string, context?: string) => {
    console.error(`[Error][${context || 'Global'}]: ${message}`);
    errorReporterRegistry.captureMessage(message, {
      context: context || 'Global',
    });
  }
};

