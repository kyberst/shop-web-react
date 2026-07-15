import React from 'react';
import { motion } from 'motion/react';
import { Star, Shield, CheckCircle, ShoppingCart } from 'lucide-react';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';

import { ProductCardProps } from './product-card.types';

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
  t,
}) => {
  return (
    <motion.div
      id={`product-card-${product.id}`}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => onViewDetails(product.id)}
      className="bg-white rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden flex flex-col font-sans group"
    >
      {/* Product Image */}
      <div className="aspect-square bg-gray-50/70 p-4 flex items-center justify-center relative overflow-hidden border-b border-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isTradeAssurance && (
            <span className="bg-orange-500 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-xs">
              <Shield size={10} />
              <span>TA</span>
            </span>
          )}
          {product.isVerified && (
            <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-xs">
              <CheckCircle size={10} />
              <span>VERIFIED</span>
            </span>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col gap-2">
        {/* Supplier & Country */}
        <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
          <span className="truncate max-w-[120px]">{product.supplierName || 'Global Supplier'}</span>
          <span>{product.supplierCountry || 'CN'}</span>
        </div>

        {/* Title */}
        <h3 className="text-xs font-bold text-gray-800 line-clamp-2 leading-relaxed min-h-[36px] group-hover:text-[#FF6A00] transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.floor(product.rating || 5) ? 'currentColor' : 'none'}
                className="stroke-current"
              />
            ))}
          </div>
          <span className="text-[10px] font-bold text-gray-400">({product.rating || 5.0})</span>
        </div>

        {/* Price & MOQ */}
        <div className="mt-auto pt-2 flex items-end justify-between border-t border-gray-50">
          <div>
            <div className="text-sm font-black text-gray-900 leading-none">
              {formatCurrency(product.price)}
              <span className="text-[10px] font-bold text-gray-400 ml-1">/ {t('productDetail.piece')}</span>
            </div>
            <div className="text-[10px] font-bold text-gray-400 mt-1">
              MOQ: {product.moq || 1} {product.moq === 1 ? t('productDetail.piece') : t('productDetail.pieces_plural')}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={(e) => onAddToCart(product, e)}
            className="w-8 h-8 bg-orange-50 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white rounded-xl flex items-center justify-center transition-all shadow-xs duration-200 border border-orange-100 hover:border-[#FF6A00]"
          >
            <ShoppingCart size={14} className="stroke-current" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
