export interface ApiRawResponse<T = any> {
  success: boolean;
  message?: string;
  statusCode?: number;
  resultType?: string;
  error?: any;
  data?: T;
}
