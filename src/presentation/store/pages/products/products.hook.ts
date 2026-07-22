import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { useDependencies } from '@/shared/context/dependencies.context';

export const useProducts = () => {
  const { product: productDeps, sales, shared } = useDependencies();
  const { getProductsUseCase, getCategoriesUseCase, useProductStore } = productDeps;
  const { useCartStore } = sales;
  const { useToastStore } = shared;
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [categoryParams, setSearchParams] = useSearchParams();

  const { products } = useProductStore();
  const { categories } = useProductStore();
  const { isLoading } = useProductStore();
  const { setProducts } = useProductStore();
  const { setCategories } = useProductStore();
  const { setIsLoading } = useProductStore();
  const { addItem } = useCartStore();
  const { addToast } = useToastStore();

  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategoriesUseCase.execute();
        setCategories(data);
      } catch (err) {
        // Silent
      }
    };
    fetchCategories();
  }, [getCategoriesUseCase, setCategories]);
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
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await getProductsUseCase.execute({
          page: currentPage, limit, category, search, sortBy, tradeAssurance, verifiedOnly, minPrice, maxPrice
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
  }, [currentPage, limit, category, search, sortBy, tradeAssurance, verifiedOnly, minPrice, maxPrice, setProducts, setIsLoading]);

  const categoryNames = useMemo(() => {
    const activeCats = (categories || []).filter((c) => c && c.isActive !== false).map((c) => c.name);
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
