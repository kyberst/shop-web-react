import { request } from './request';
import { ApiPayloadValue } from '@/shared/types/api.types';

export async function post<T>(url: string, data?: ApiPayloadValue, options?: { silent?: boolean }): Promise<T> {
  return request<T>(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : undefined,
    silent: options?.silent,
    credentials: 'include',
  });
}
