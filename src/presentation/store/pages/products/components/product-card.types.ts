import React from 'react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onViewDetails: (id: string) => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}
