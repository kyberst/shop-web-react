export interface ProductsToolbarProps {
  category: string;
  totalItems: number;
  sortBy: string;
  setSortBy: (val: string) => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
  limit: number;
  setPageSize: (val: number) => void;
}
