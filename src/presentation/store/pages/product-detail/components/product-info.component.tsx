import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, ShieldCheck, Target, Award, Check } from 'lucide-react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';

import { ProductInfoProps } from './product-info.types';

export const ProductInfo: React.FC<ProductInfoProps> = ({
  t, product, quantity, setQuantity, incrementQuantity, decrementQuantity, handleAddToCart, handleBuyNow
}) => {
  const minOrder = product.moq || 1;
  return (
    <div id="product-detail-info" className="lg:col-span-7 flex flex-col font-sans">
      <h1 id="product-detail-title" className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-950 leading-tight tracking-tight mb-3">
        {product.name}
      </h1>

      {/* Ratings & Supplier */}
      <div id="product-ratings-row" className="flex flex-wrap items-center gap-3 mb-5 text-xs sm:text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <span className="font-extrabold text-[#FF6A00] bg-orange-50 px-2 py-0.5 rounded text-xs">
            ★ {product.rating || 4.5}
          </span>
        </div>
        <span className="text-gray-300">|</span>
        <span className="hover:text-[#FF6A00] cursor-pointer">
          {((product.id.charCodeAt(0) * 11) % 80) + 14} {t('productDetail.reviews')}
        </span>
        <span className="text-gray-300">|</span>
        <span className="text-green-600 font-bold flex items-center gap-1">
          <Check size={14} /> {t('productDetail.inStock')}
        </span>
      </div>

      {/* Pricing Section */}
      <div id="product-price-card" className="bg-orange-50/50 border border-orange-100 rounded-2xl p-5 mb-6">
        <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1.5">{t('productDetail.wholesalePrice')}</div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-gray-950 tracking-tight">{formatCurrency(product.price)}</span>
          <span className="text-xs text-gray-500">/ {t('productCard.piece')}</span>
        </div>
        <div className="text-xs text-gray-500 mt-2 flex items-center gap-1.5 font-medium">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          {t('productDetail.dispatchInfo')}
        </div>
      </div>

      {/* Ordering Options */}
      <div id="product-order-options" className="space-y-5">
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs font-black text-gray-700 uppercase tracking-wider">
            {t('productDetail.quantity')}:
          </span>
          <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white shadow-xs">
            <button 
              type="button"
              id="qty-decrement" 
              onClick={decrementQuantity} 
              className="px-3 py-1.5 hover:bg-gray-50 text-gray-500 active:text-gray-900 font-black text-base transition-colors"
            >
              -
            </button>
            <input
              type="number"
              id="qty-input"
              min={minOrder}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(minOrder, Number(e.target.value)))}
              className="w-12 text-center font-extrabold text-gray-900 border-x border-gray-200 py-1 text-sm focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button 
              type="button"
              id="qty-increment" 
              onClick={incrementQuantity} 
              className="px-3 py-1.5 hover:bg-gray-50 text-gray-500 active:text-gray-900 font-black text-base transition-colors"
            >
              +
            </button>
          </div>
          <span className="text-xs text-gray-400 font-bold">
            {t('productDetail.pieces')} {t('productDetail.minOrder', { count: minOrder, unit: t(minOrder > 1 ? 'productDetail.pieces_plural' : 'productDetail.piece') })}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <motion.button
            id="buy-now-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBuyNow}
            className="flex-1 bg-[#FF6A00] hover:bg-[#E55F00] text-white py-3 px-6 rounded-xl font-extrabold text-sm transition-colors shadow-sm text-center"
          >
            {t('productDetail.buyNow')}
          </motion.button>
          <motion.button
            id="add-to-cart-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="flex-1 border border-[#FF6A00] text-[#FF6A00] py-3 px-6 rounded-xl font-extrabold text-sm hover:bg-orange-50/50 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart size={16} />
            {t('productCard.addToCart')}
          </motion.button>
        </div>
      </div>

      {/* Guarantees */}
      <div id="product-guarantees" className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-6 border-t border-gray-150">
        <div className="flex gap-2 items-start text-[11px] text-gray-600">
          <ShieldCheck className="text-[#FF6A00] shrink-0" size={18} />
          <div>
            <span className="font-extrabold text-gray-900 block">{t('productDetail.guarantees.tradeAssurance.title')}</span>
            {t('productDetail.guarantees.tradeAssurance.desc')}
          </div>
        </div>
        <div className="flex gap-2 items-start text-[11px] text-gray-600">
          <Target className="text-blue-500 shrink-0" size={18} />
          <div>
            <span className="font-extrabold text-gray-900 block">{t('productDetail.guarantees.verifiedSupplier.title')}</span>
            {t('productDetail.guarantees.verifiedSupplier.desc')}
          </div>
        </div>
        <div className="flex gap-2 items-start text-[11px] text-gray-600">
          <Award className="text-emerald-500 shrink-0" size={18} />
          <div>
            <span className="font-extrabold text-gray-900 block">{t('productDetail.guarantees.qualityStandard.title')}</span>
            {t('productDetail.guarantees.qualityStandard.desc')}
          </div>
        </div>
      </div>
    </div>
  );
};
