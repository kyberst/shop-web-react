import { TFunction } from 'i18next';
import { AuthUser } from '@/shared/types/auth.types';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';

export interface HeaderViewProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  user: AuthUser | null;
  totalItems: number;
  t: TFunction;
  language: string;
  toggleLanguage: () => void;
  handleLogout: () => void;
  categoryQuery: string;
  setSearchQuery: (query: string) => void;
  handleSearchSubmit: (e: React.FormEvent) => void;
  suggestions: Product[];
  showSuggestions: boolean;
  setShowSuggestions: (show: boolean) => void;
  isLoadingSuggestions: boolean;
  handleSuggestionClick: (id: string) => void;
}

