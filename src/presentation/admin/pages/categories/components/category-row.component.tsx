import React from 'react';
import { motion } from 'motion/react';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { Power, Edit2, Trash2 } from 'lucide-react';
import { CategoryRowProps } from './category-row.types';

/**
 * Renders a single row in the Categories administration table.
 */
export const CategoryRow: React.FC<CategoryRowProps> = ({
  category,
  index,
  productCounts,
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
      className={`hover:bg-gray-50/50 transition-colors group ${category.isActive === false ? 'opacity-65' : ''}`}
    >
      <td className="px-6 py-4">
        <span className="font-bold text-gray-900 tracking-tight">{category.name}</span>
      </td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-600 border border-gray-200">
          {productCounts[category.name] || 0} {t('admin.categories.table.items')}
        </span>
      </td>
      <td className="px-6 py-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${category.isActive !== false ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
          {category.isActive !== false ? t('admin.products.table.active') : t('admin.products.table.inactive')}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="flex items-center justify-end gap-1.5">
          <button 
            onClick={() => onToggleActive(category)} 
            disabled={isReadOnly}
            title={isReadOnly ? t('admin.products.actions.restricted') : (category.isActive !== false ? t('admin.products.actions.deactivate') : t('admin.products.actions.activate'))} 
            className={`p-2 rounded-lg transition-all ${isReadOnly ? 'text-gray-300 cursor-not-allowed' : (category.isActive !== false ? 'text-emerald-600 hover:bg-emerald-50 cursor-pointer active:scale-90' : 'text-gray-400 hover:bg-gray-100 cursor-pointer active:scale-90')}`}
          >
            <Power size={16} />
          </button>
          <button 
            onClick={() => onEditClick(category)} 
            disabled={isReadOnly}
            title={isReadOnly ? t('admin.products.actions.restricted') : t('admin.products.actions.edit')}
            className={`p-2 rounded-lg transition-all ${isReadOnly ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50 cursor-pointer active:scale-90'}`}
          >
            <Edit2 size={16} />
          </button>
          <button 
            onClick={() => onDeleteClick(category)} 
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
