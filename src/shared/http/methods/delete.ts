import { request } from './request';

export async function remove<T>(url: string, options?: { silent?: boolean }): Promise<T> {
  return request<T>(url, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    silent: options?.silent,
    credentials: 'include',
  });
}
