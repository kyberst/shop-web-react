export interface CheckoutRequestDto {
  id?: string;
  userId: string;
  customer: string;
  customerEmail: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    imageUrl?: string;
    moq?: number;
  }[];
  total: number;
  shippingAddress: string;
  currency?: string;
}
