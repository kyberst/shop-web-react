import { get } from '@/shared/http/methods/get';
import { post } from '@/shared/http/methods/post';
import { patch } from '@/shared/http/methods/patch';
import { remove } from '@/shared/http/methods/delete';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';

export const apiClient: IHttpClient = {
  get,
  post,
  patch,
  delete: remove,
};

export * from '@/shared/interfaces/core/api-raw-response.interface';
export * from '@/shared/interfaces/core/request-options.interface';
export * from '@/shared/types/api.types';
