import { request } from './request';

export async function get<T>(url: string, options?: { silent?: boolean }): Promise<T> {
  return request<T>(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    silent: options?.silent,
    credentials: 'include',
  });
}
