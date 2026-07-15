export interface AdminProductResponseDto {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  moq?: number;
  rating?: number;
  supplierName?: string;
  supplierCountry?: string;
  isTradeAssurance?: boolean;
  isVerified?: boolean;
  isActive?: boolean;
}
