import { CreateManualOrderItemRequestDto } from './create-manual-order-item.request.dto';

export interface CreateManualOrderRequestDto {
  id: string;
  items: CreateManualOrderItemRequestDto[];
  userId?: string;
  customer: string;
  customerEmail: string;
  shippingAddress: string;
  total: number;
  status: string;
}
