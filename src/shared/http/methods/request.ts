import { AppError } from '@/shared/errors/app-error';
import { emitToast } from '@/shared/utils/toast-emitter';
import { ApiRawResponse } from '@/shared/interfaces/core/api-raw-response.interface';
import { RequestOptions } from '@/shared/interfaces/core/request-options.interface';

export async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { silent, ...fetchOptions } = options;
  
  let finalUrl = url;
  if (url === '/api') {
    finalUrl = '/api/v1';
  } else if (url.startsWith('/api/')) {
    if (!/^\/api\/v\d+\//.test(url)) {
      finalUrl = url.replace(/^\/api\//, '/api/v1/');
    }
  }

  const token = localStorage.getItem('auth_token');
  const headers = new Headers(fetchOptions.headers || { 'Content-Type': 'application/json' });
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const finalOptions = {
    ...fetchOptions,
    headers,
  };

  try {
    const response = await fetch(finalUrl, finalOptions);

    let result: ApiRawResponse<T> | null = null;
    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('application/json')) {
      try {
        result = await response.json() as ApiRawResponse<T>;
      } catch {
        // Fallback if JSON parse fails
      }
    }

    if (!response.ok || (result && !result.success)) {
      const message = result?.message || `HTTP error ${response.status}: ${response.statusText || 'Server Error'}`;
      const code = result?.statusCode?.toString() || response.status.toString();
      const resultType = result?.resultType || 'UNKNOWN_ERROR';
      const errorDetails = result?.error || null;
      
      throw new AppError(message, code, resultType, errorDetails);
    }

    if (!result) {
      throw new AppError('Received invalid or empty response from server', 'INVALID_RESPONSE');
    }

    return result.data as T;
  } catch (error) {
    const appError = error instanceof AppError 
      ? error 
      : new AppError(error instanceof Error ? error.message : 'Network Error', 'NETWORK_ERROR');

    if (!silent) {
      // Automatically show global toast notification on request failure
      emitToast(appError.message, 'error');
    }

    throw appError;
  }
}
