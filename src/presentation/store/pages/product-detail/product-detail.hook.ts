import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { CartItemEntity } from '@/domain/entities/cart-item.entity';

export const useProductDetail = () => {
  const { product: productDeps, sales, shared } = useDependencies();
  const { getProductByIdUseCase, productStore } = productDeps;
  const { cartStore } = sales;
  const { toastStore } = shared;
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = cartStore.useActions();
  const { addToast } = toastStore.useActions();
  const { handleError } = useError();
  
  const products = productStore.useProducts();
  const [localProduct, setLocalProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const product = useMemo(() => {
    return localProduct || products.find((p) => p.id === id) || null;
  }, [products, id, localProduct]);

  // Fetch product if not in store
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      if (products.find((p) => p.id === id)) return;

      setIsLoading(true);
      try {
        const data = await getProductByIdUseCase.execute(id);
        setLocalProduct(data);
      } catch (err) {
        handleError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id, products, handleError]);

  const [quantity, setQuantity] = useState(1);

  // Initialize quantity to MOQ when product changes
  useEffect(() => {
    if (product) {
      setQuantity(product.moq || 1);
    }
  }, [product]);

  const [activeTab, setActiveTab] = useState<'details' | 'specifications' | 'reviews'>('details');

  const handleAddToCart = () => {
    if (!product) return;
    
    try {
      CartItemEntity.validateQuantity(product.name, quantity, product.moq || 1);
      
      addItem(product, quantity);
      addToast(`${quantity} x ${product.name} ${t('productDetail.addedToCart', { defaultValue: 'added to cart!' })}`, 'success');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      handleError(errorObj, 'AddToCart');
    }
  };

  const handleBuyNow = () => {
    if (!product) return;
    
    try {
      CartItemEntity.validateQuantity(product.name, quantity, product.moq || 1);
      
      addItem(product, quantity);
      navigate('/cart');
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      handleError(errorObj, 'BuyNow');
    }
  };

  const incrementQuantity = () => {
    setQuantity(prev => {
      const next = prev + 1;
      if (next > 10000) {
        addToast(t('productDetail.maxLimitExceeded', { defaultValue: 'Maximum order limit is 10,000 units' }), 'error');
        return prev;
      }
      return next;
    });
  };

  const decrementQuantity = () => {
    setQuantity(prev => {
      const min = product?.moq || 1;
      const next = prev - 1;
      if (next < min) {
        addToast(t('productDetail.minLimitRequired', { defaultValue: `Minimum order quantity of ${min} is required` }), 'error');
        return prev;
      }
      return next;
    });
  };

  return {
    t,
    product,
    quantity,
    setQuantity,
    incrementQuantity,
    decrementQuantity,
    activeTab,
    setActiveTab,
    handleAddToCart,
    handleBuyNow,
    navigate,
  };
};
