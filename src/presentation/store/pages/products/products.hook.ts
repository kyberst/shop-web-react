import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useProducts = () => {
  const { getProductsUseCase, useProductStore, useCartStore, useToastStore } = useDependencies();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [categoryParams, setSearchParams] = useSearchParams();

  const products = useProductStore((s: any) => s.products);
  const categories = useProductStore((s: any) => s.categories);
  const isLoading = useProductStore((s: any) => s.isLoading);
  const setProducts = useProductStore((s: any) => s.setProducts);
  const setIsLoading = useProductStore((s: any) => s.setIsLoading);
  const addItem = useCartStore((s: any) => s.addItem);
  const addToast = useToastStore((s: any) => s.addToast);

  const [totalItems, setTotalItems] = useState(0);
  const category = categoryParams.get('category') || 'All';
  const sortBy = categoryParams.get('sortBy') || 'best';

  const [tradeAssurance, setTradeAssurance] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [tempMin, setTempMin] = useState('');
  const [tempMax, setTempMax] = useState('');
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const [limit, setPageSize] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await getProductsUseCase.execute({
          page: currentPage, limit, category, sortBy, tradeAssurance, verifiedOnly, minPrice, maxPrice
        });
        setProducts(currentPage === 1 ? response.items : [...products, ...response.items]);
        setTotalItems(response.total);
      } catch (err) {
        // Handled globally
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, limit, category, sortBy, tradeAssurance, verifiedOnly, minPrice, maxPrice, setProducts, setIsLoading]);

  const categoryNames = useMemo(() => {
    const activeCats = (categories || []).filter((c: any) => c && c.isActive !== false).map((c: any) => c.name);
    return ['All', ...activeCats];
  }, [categories]);

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(categoryParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || (key === 'category' && value === 'All')) params.delete(key);
      else params.set(key, value);
    });
    setSearchParams(params);
  };

  const handleApplyPrice = () => {
    const min = parseFloat(tempMin);
    const max = parseFloat(tempMax);
    setMinPrice(isNaN(min) ? null : min);
    setMaxPrice(isNaN(max) ? null : max);
  };

  const handleClearPrice = () => {
    setTempMin('');
    setTempMax('');
    setMinPrice(null);
    setMaxPrice(null);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [category, tradeAssurance, verifiedOnly, minPrice, maxPrice, sortBy, limit]);

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, product.moq || 1);
    addToast(t('productDetail.addedToCart'), 'success');
  };

  return {
    t,
    products,
    totalItems,
    limit,
    setPageSize,
    currentPage,
    setCurrentPage,
    totalPages: Math.ceil(totalItems / limit),
    categories: categoryNames,
    category,
    setCategory: (cat: string) => updateParams({ category: cat }),
    sortBy,
    setSortBy: (sort: string) => updateParams({ sortBy: sort }),
    tradeAssurance,
    setTradeAssurance,
    verifiedOnly,
    setVerifiedOnly,
    tempMin,
    setTempMin,
    tempMax,
    setTempMax,
    handleApplyPrice,
    handleClearPrice,
    handleAddToCart,
    isLoading,
    navigate,
  };
};
