import { request } from './request';
import { ApiPayloadValue } from '@/infrastructure/types/core/api-payload-value.type';

export async function patch<T>(url: string, data: ApiPayloadValue, options?: { silent?: boolean }): Promise<T> {
  return request<T>(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    silent: options?.silent,
    credentials: 'include',
  });
}
