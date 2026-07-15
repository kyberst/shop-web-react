import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Globe } from 'lucide-react';
import { MainLayout } from '@/presentation/shared/templates/main.layout';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { ProductInfo } from './components/product-info.component';
import { ProductAccordion } from './components/product-accordion.component';

import { ProductDetailViewProps } from './product-detail-view.types';

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  t,
  product,
  quantity,
  setQuantity,
  incrementQuantity,
  decrementQuantity,
  handleAddToCart,
  handleBuyNow,
  navigate,
}) => {
  if (!product) {
    return (
      <MainLayout>
        <div id="product-not-found-container" className="max-w-7xl mx-auto px-4 py-24 text-center font-sans">
          <h2 id="product-not-found-title" className="text-xl font-extrabold text-gray-900 mb-4">{t('productDetail.notFound')}</h2>
          <button 
            id="product-not-found-back-btn" 
            onClick={() => navigate('/')} 
            className="bg-[#FF6A00] hover:bg-[#E55F00] text-white px-6 py-2.5 rounded-xl font-extrabold transition-all text-sm shadow-xs"
          >
            {t('productDetail.back')}
          </button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div id="product-detail-page-container" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 font-sans">
        {/* Back Link */}
        <button
          id="product-detail-back-btn"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-black text-gray-500 hover:text-[#FF6A00] uppercase tracking-wider mb-6 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          {t('productDetail.back', { defaultValue: 'Back to products' })}
        </button>

        {/* Product Grid */}
        <div id="product-detail-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs">
          {/* Product Gallery */}
          <div id="product-detail-gallery" className="lg:col-span-5 flex flex-col gap-4">
            <div id="product-main-image-container" className="aspect-square bg-gray-50 border border-gray-150 rounded-xl overflow-hidden relative flex items-center justify-center p-6">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src={product.imageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
              <span id="product-category-tag" className="absolute top-4 left-4 bg-gray-900 text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">
                {product.category}
              </span>
              {product.supplierCountry && (
                <span className="absolute top-4 right-4 bg-gray-100 text-gray-700 text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1 border border-gray-200 shadow-xs">
                  <Globe size={11} />
                  <span>{product.supplierCountry}</span>
                </span>
              )}
            </div>
          </div>

          {/* Product Buying Controls */}
          <ProductInfo 
            t={t}
            product={product}
            quantity={quantity}
            setQuantity={setQuantity}
            incrementQuantity={incrementQuantity}
            decrementQuantity={decrementQuantity}
            handleAddToCart={handleAddToCart}
            handleBuyNow={handleBuyNow}
          />
        </div>

        {/* Detailed Accordion Section */}
        <ProductAccordion 
          t={t}
          product={product}
        />
      </div>
    </MainLayout>
  );
};
