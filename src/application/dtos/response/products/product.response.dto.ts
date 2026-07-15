export interface ProductResponseDto {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  moq?: number;
  tradeAssurance?: boolean;
  verifiedSupplier?: boolean;
  rating?: number;
  supplierName?: string;
  supplierCountry?: string;
  isTradeAssurance?: boolean;
  isVerified?: boolean;
  isActive?: boolean;
}
