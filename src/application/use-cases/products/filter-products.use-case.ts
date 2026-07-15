import { ProductEntity } from '@/domain/entities/product.entity';

export interface FilterOptions {
  category: string;
  search: string;
  tradeAssurance: boolean;
  verifiedOnly: boolean;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: string;
}

export class FilterProductsUseCase {
  execute(products: ProductEntity[], options: FilterOptions): ProductEntity[] {
    const { 
      category, 
      search, 
      tradeAssurance, 
      verifiedOnly, 
      minPrice, 
      maxPrice, 
      sortBy 
    } = options;

    let result = (products || []).filter(p => p && p.isActive !== false);

    // Category filter
    if (category !== 'All') {
      result = result.filter(p => p && p.category && p.category.toLowerCase() === category.toLowerCase());
    }

    // Search query filter
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        p => p && (
          (p.name || '').toLowerCase().includes(q) || 
          (p.description || '').toLowerCase().includes(q)
        )
      );
    }

    // Trade Assurance filter
    if (tradeAssurance) {
      result = result.filter(p => p.isTradeAssurance);
    }

    // Verified Supplier filter
    if (verifiedOnly) {
      result = result.filter(p => p.isVerified);
    }

    // Price range filters
    if (minPrice !== null) {
      result = result.filter(p => p.price >= minPrice);
    }
    if (maxPrice !== null) {
      result = result.filter(p => p.price <= maxPrice);
    }

    // Sorting
    if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }
}

