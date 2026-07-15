import { get } from '@/shared/http/methods/get';
import { post } from '@/shared/http/methods/post';
import { patch } from '@/shared/http/methods/patch';
import { remove } from '@/shared/http/methods/delete';

export const apiClient = {
  get,
  post,
  patch,
  delete: remove,
};

export * from '@/shared/interfaces/core/api-raw-response.interface';
export * from '@/shared/interfaces/core/request-options.interface';
export * from '@/infrastructure/types/core/api-payload-value.type';
