export interface MobileCategoriesProps {
  categories: string[];
  category: string;
  setCategory: (category: string) => void;
  t: (key: string, options?: Record<string, string | number | boolean>) => string;
}
