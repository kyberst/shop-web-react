export interface CreateProductRequestDto {
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  moq?: number;
  supplierName?: string;
  supplierCountry?: string;
  isTradeAssurance?: boolean;
  isVerified?: boolean;
}
