import React from 'react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface ProductsViewProps {
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  products: Product[];
  totalItems: number;
  limit: number;
  setPageSize: (val: number) => void;
  currentPage: number;
  setCurrentPage: (val: number) => void;
  totalPages: number;
  categories: string[];
  category: string;
  setCategory: (category: string) => void;
  sortBy: string;
  setSortBy: (val: string) => void;
  tradeAssurance: boolean;
  setTradeAssurance: (val: boolean) => void;
  verifiedOnly: boolean;
  setVerifiedOnly: (val: boolean) => void;
  tempMin: string;
  setTempMin: (val: string) => void;
  tempMax: string;
  setTempMax: (val: string) => void;
  handleApplyPrice: () => void;
  handleClearPrice: () => void;
  handleAddToCart: (product: Product, e: React.MouseEvent) => void;
  isLoading: boolean;
  navigate: (path: string) => void;
}
