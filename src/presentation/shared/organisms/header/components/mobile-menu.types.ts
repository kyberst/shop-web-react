import { TFunction } from 'i18next';
import { AuthUser } from '@/shared/types/auth.types';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user: AuthUser | null;
  t: TFunction;
  toggleLanguage: () => void;
  logout: () => void;
  language: string;
  categoryQuery?: string;
  setSearchQuery?: (val: string) => void;
  handleSearchSubmit?: (e: React.FormEvent) => void;
  suggestions?: Product[];
  handleSuggestionClick?: (id: string) => void;
  isLoadingSuggestions?: boolean;
}
