export interface ProductQueryRequestDto {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  tradeAssurance?: boolean;
  verifiedOnly?: boolean;
  minPrice?: number | null;
  maxPrice?: number | null;
}
