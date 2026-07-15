export interface CheckoutRequestDto {
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    moq: number;
  }[];
  currency?: string;
}
