import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useNotifications } from '@/presentation/shared/hooks/use-notifications.hook';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { useDependencies } from '@/shared/context/dependencies.context';
import { errorLogger } from '@/shared/errors/error-logger';

/**
 * Hook to manage the Header logic
 */
export const useHeader = () => {
  const { auth, sales, product } = useDependencies();
  const { authStore } = auth;
  const { cartStore } = sales;
  const { getProductsUseCase } = product;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { logout } = authStore.useActions();
  const items = cartStore.useItems();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [categoryParams] = useSearchParams();

  // Search input state
  const [categoryQuery, setSearchQuery] = useState(categoryParams.get('search') || '');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  // Keep state in sync with URL search parameter
  useEffect(() => {
    setSearchQuery(categoryParams.get('search') || '');
  }, [categoryParams]);

  // Fetch product search suggestions
  useEffect(() => {
    const query = categoryQuery.trim();
    if (!query) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setIsLoadingSuggestions(true);
      try {
        const res = await getProductsUseCase.execute({
          search: query,
          limit: 5,
          page: 1,
        });
        setSuggestions(res.items || []);
      } catch (err) {
        errorLogger.log(err instanceof Error ? err : new Error(String(err)), 'HeaderHook.fetchCategorySuggestions');
        setSuggestions([]);
      } finally {
        setIsLoadingSuggestions(false);
      }
    }, 200);

    return () => clearTimeout(delayDebounceFn);
  }, [categoryQuery, getProductsUseCase]);

  const {
    user,
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    visibleNotifications,
    unreadCount,
    markAllAsRead,
    showAllNotifications,
    setShowAllNotifications,
  } = useNotifications();

  const language = i18n.language;

  const totalItems = items.reduce((sum: number, item) => sum + item.quantity, 0);

  const toggleLanguage = () => {
    i18n.changeLanguage(language === 'en' ? 'es' : 'en');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (categoryQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(categoryQuery.trim())}`);
    } else {
      navigate('/');
    }
  };

  const handleSuggestionClick = (productId: string) => {
    setShowSuggestions(false);
    navigate(`/product/${productId}`);
  };

  return {
    mobileMenuOpen,
    setMobileMenuOpen,
    user,
    totalItems,
    t,
    language,
    toggleLanguage,
    handleLogout,
    categoryQuery,
    setSearchQuery,
    handleSearchSubmit,
    suggestions,
    showSuggestions,
    setShowSuggestions,
    isLoadingSuggestions,
    handleSuggestionClick,
    notificationsOpen,
    setNotificationsOpen,
    notifications,
    visibleNotifications,
    unreadCount,
    markAllAsRead,
    showAllNotifications,
    setShowAllNotifications,
  };
};
