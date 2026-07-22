export interface PaymentIntentItemDto {
  price: number;
  quantity: number;
}

export interface CreatePaymentIntentRequestDto {
  items: PaymentIntentItemDto[];
}
