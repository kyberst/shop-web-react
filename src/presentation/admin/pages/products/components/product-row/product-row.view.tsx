import React from 'react';
import { motion } from 'motion/react';
import { AdminProductResponseDto as AdminProduct } from '@/application/dtos/response/products/admin-product.response.dto';
import { Power, Edit2, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';

import { ProductRowProps } from './product-row.types';

/**
 * Renders a single row in the Products administration table.
 */
export const ProductRow: React.FC<ProductRowProps> = ({
  product,
  index,
  isReadOnly,
  t,
  onToggleActive,
  onEditClick,
  onDeleteClick,
}) => {
  return (
    <motion.tr 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      className={`hover:bg-gray-50/50 transition-colors group ${!product.isActive ? 'opacity-65' : ''}`}
    >
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <motion.img 
            whileHover={{ scale: 1.1 }}
            src={product.imageUrl} 
            alt={product.name} 
            className="w-10 h-10 rounded-xl object-cover bg-gray-100 border border-gray-200 shadow-sm" 
          />
          <div className="min-w-0">
            <p className="font-bold text-gray-900 truncate max-w-[200px]">{product.name}</p>
            <p className="text-[11px] font-medium text-gray-400 truncate max-w-[220px] mt-0.5">{product.description}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-600 border border-gray-200">{product.category}</span>
      </td>
      <td className="px-6 py-4 font-black text-gray-900">{formatCurrency(product.price)}</td>
      <td className="px-6 py-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${product.isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
          {product.isActive ? t('admin.products.table.active') : t('admin.products.table.inactive')}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="flex items-center justify-end gap-1.5" id={`product-actions-${product.id}`}>
          <button 
            id={`toggle-active-${product.id}`}
            onClick={() => onToggleActive(product)} 
            disabled={isReadOnly}
            title={isReadOnly ? t('admin.products.actions.restricted') : (product.isActive ? t('admin.products.actions.deactivate') : t('admin.products.actions.activate'))} 
            className={`p-2 rounded-lg transition-all ${isReadOnly ? 'text-gray-300 cursor-not-allowed' : (product.isActive ? 'text-emerald-600 hover:bg-emerald-50 cursor-pointer active:scale-90' : 'text-gray-400 hover:bg-gray-100 cursor-pointer active:scale-90')}`}
          >
            <Power size={16} />
          </button>
          <button 
            id={`edit-product-${product.id}`}
            onClick={() => onEditClick(product)} 
            disabled={isReadOnly}
            title={isReadOnly ? t('admin.products.actions.restricted') : t('admin.products.actions.edit')}
            className={`p-2 rounded-lg transition-all ${isReadOnly ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer active:scale-90'}`}
          >
            <Edit2 size={16} />
          </button>
          <button 
            id={`delete-product-${product.id}`}
            onClick={() => onDeleteClick(product)} 
            disabled={isReadOnly}
            title={isReadOnly ? t('admin.products.actions.restricted') : t('admin.products.actions.delete')}
            className={`p-2 rounded-lg transition-all ${isReadOnly ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer active:scale-90'}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </motion.tr>
  );
};
