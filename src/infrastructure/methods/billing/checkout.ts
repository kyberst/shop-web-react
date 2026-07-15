import { apiClient } from '@/shared/http/api-client';
import { CheckoutRequestDto as CheckoutPayload } from '@/application/dtos/request/billing/checkout.request.dto';
import { CheckoutResponseDto as CheckoutResponse } from '@/application/dtos/response/billing/checkout.response.dto';

export async function checkout(orderData: CheckoutPayload): Promise<CheckoutResponse> {
  return await apiClient.post<CheckoutResponse>('/api/orders', orderData);
}
