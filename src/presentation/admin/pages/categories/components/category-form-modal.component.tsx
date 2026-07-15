import React, { useState, useEffect } from 'react';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';
import { useTranslation } from 'react-i18next';

import { CategoryFormModalProps } from './category-form-modal.types';

export const CategoryFormModal: React.FC<CategoryFormModalProps> = ({
  isOpen,
  onCancel,
  category,
  onSave,
  isLoading = false
}) => {
  const [name, setName] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    if (isOpen) {
      setName(category ? category.name : '');
    }
  }, [isOpen, category]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[70] p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100 animate-[fadeIn_0.2s_ease-out]">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{category ? t('admin.categories.modals.editTitle') : t('admin.categories.modals.addTitle')}</h2>
        <form onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) onSave(name.trim());
        }}>
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-2">{t('admin.categories.modals.nameLabel')}</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-[#FF6A00] focus:ring-0 outline-none transition-colors font-medium text-gray-900" 
              required 
              autoFocus 
              disabled={isLoading}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
            <button type="button" onClick={onCancel} disabled={isLoading} className="px-5 py-2.5 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer disabled:opacity-50">{t('admin.common.cancel')}</button>
            <button type="submit" disabled={isLoading || !name.trim()} className="px-5 py-2.5 bg-[#FF6A00] text-white rounded-xl font-bold hover:bg-[#E55F00] transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-2">
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {t('admin.common.saving', { defaultValue: 'Saving...' })}
                </>
              ) : (
                t('admin.common.save')
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
