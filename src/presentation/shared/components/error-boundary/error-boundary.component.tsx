import React, { Component, ErrorInfo } from 'react';
import { logger } from '@/shared/utils/logger';

import { GlobalErrorBoundaryProps, GlobalErrorBoundaryState } from './error-boundary.types';
import { ErrorBoundaryView } from './error-boundary-view';

export class GlobalErrorBoundary extends Component<GlobalErrorBoundaryProps, GlobalErrorBoundaryState> {
  public state: GlobalErrorBoundaryState = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): GlobalErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return <ErrorBoundaryView error={this.state.error} onReset={this.handleReset} />;
    }

    return this.props.children;
  }
}
