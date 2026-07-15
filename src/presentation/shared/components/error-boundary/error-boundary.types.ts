import { ReactNode } from 'react';

export interface GlobalErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface GlobalErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}
