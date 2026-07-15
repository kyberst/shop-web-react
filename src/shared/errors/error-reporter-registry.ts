import { IErrorReporter } from './error-reporter.interface';

const reporters: IErrorReporter[] = [];

export const errorReporterRegistry = {
  register: (reporter: IErrorReporter) => {
    reporters.push(reporter);
  },
  
  captureException: (error: Error, context?: Record<string, any>) => {
    reporters.forEach((reporter) => {
      try {
        reporter.captureException(error, context);
      } catch (err) {
        console.error('Failed to report exception via registered reporter:', err);
      }
    });
  },

  captureMessage: (message: string, context?: Record<string, any>) => {
    reporters.forEach((reporter) => {
      try {
        reporter.captureMessage(message, context);
      } catch (err) {
        console.error('Failed to report message via registered reporter:', err);
      }
    });
  }
};
