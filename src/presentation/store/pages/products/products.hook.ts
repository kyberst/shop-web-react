import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useProducts = () => {
  const { product: productDeps, sales, shared } = useDependencies();
  const { getProductsUseCase, getCategoriesUseCase, productStore } = productDeps;
  const { cartStore } = sales;
  const { toastStore } = shared;
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [categoryParams, setSearchParams] = useSearchParams();

  const products = productStore.useProducts();
  const categories = productStore.useCategories();
  const isLoading = productStore.useIsLoading();
  const { fetchProducts, fetchCategories } = productStore.useActions();
  const { addItem } = cartStore.useActions();
  const { addToast } = toastStore.useActions();

  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const fetchCategoriesList = async () => {
      try {
        await fetchCategories(getCategoriesUseCase);
      } catch (err) {
        // Silent
      }
    };
    fetchCategoriesList();
  }, [getCategoriesUseCase, fetchCategories]);
  const category = categoryParams.get('category') || 'All';
  const search = categoryParams.get('search') || '';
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
    const fetchProductsList = async () => {
      try {
        const response = await fetchProducts(getProductsUseCase, {
          page: currentPage, limit, category, search, sortBy, tradeAssurance, verifiedOnly, minPrice, maxPrice
        });
        setTotalItems(response.total);
      } catch (err) {
        // Handled globally
      }
    };
    fetchProductsList();
  }, [currentPage, limit, category, search, sortBy, tradeAssurance, verifiedOnly, minPrice, maxPrice, getProductsUseCase, fetchProducts]);

  const categoryNames = useMemo(() => {
    const activeCats = (categories || []).filter((c) => c && c.isActive !== false).map((c) => c.name);
    return ['All', ...Array.from(new Set(activeCats))];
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
  }, [category, search, tradeAssurance, verifiedOnly, minPrice, maxPrice, sortBy, limit]);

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
