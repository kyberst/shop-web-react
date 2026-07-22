import React from 'react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, ShieldAlert } from 'lucide-react';
import { CategoryFormModal } from './components/category-form-modal.component';
import { ConfirmModal } from '@/presentation/admin/pages/products/components/confirm-modal';
import { CategoryRow } from './components/category-row.component';
import { CategoryResponseDto as Category } from '@/application/dtos/response/categories/category.response.dto';

import { AdminCategoriesViewProps } from './categories-view.types';

/**
 * Presentation component for the Admin Categories page
 */
export const AdminCategoriesView: React.FC<AdminCategoriesViewProps> = ({
  t,
  state,
  actions,
}) => {
  const {
    categories, productCounts, isReadOnly, editingCategory, isFormOpen,
    categoryToDelete, categoryToToggle, isLoading
  } = state;

  const {
    setIsFormOpen, setCategoryToDelete, setCategoryToToggle,
    handleEditClick, handleAddClick, handleFormSave, handleToggleActive,
    handleConfirmToggle, handleDeactivateConfirm
  } = actions;

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="font-sans">
        {isReadOnly && (
          <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-850 px-5 py-4 rounded-xl flex items-center gap-3 text-sm font-medium shadow-2xs max-w-3xl">
            <ShieldAlert size={20} className="text-blue-600 shrink-0 animate-pulse" />
            <div>
              <p className="font-bold text-blue-900">{t('admin.products.readOnlyMode')}</p>
              <p className="text-blue-700 text-xs mt-0.5">{t('admin.categories.readOnlyDesc')}</p>
            </div>
          </div>
        )}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{t('admin.categories.management')}</h1>
          {!isReadOnly && (
            <button onClick={handleAddClick} className="flex items-center gap-2 bg-[#FF6A00] text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-[#E55F00] transition-colors shadow-xs cursor-pointer">
              <Plus size={18} /> {t('admin.categories.addCategory')}
            </button>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden max-w-3xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-900 font-bold">
                <tr>
                  <th className="px-6 py-4">{t('admin.categories.table.categoryName')}</th>
                  <th className="px-6 py-4">{t('admin.categories.table.activeProducts')}</th>
                  <th className="px-6 py-4">{t('admin.products.table.status')}</th>
                  <th className="px-6 py-4 text-right">{t('admin.products.table.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                <AnimatePresence mode="popLayout">
                  {categories.map((category, index) => (
                    <CategoryRow
                      key={category.id}
                      index={index}
                      category={category}
                      productCounts={productCounts}
                      isReadOnly={isReadOnly}
                      t={t}
                      onToggleActive={handleToggleActive}
                      onEditClick={handleEditClick}
                      onDeleteClick={setCategoryToDelete}
                    />
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {categories.length === 0 && <div className="text-center py-12 text-gray-500 font-semibold">{t('admin.categories.table.noCategories')}</div>}
        </div>
      </motion.div>

      <CategoryFormModal 
        isOpen={isFormOpen} 
        category={editingCategory} 
        onSave={handleFormSave} 
        onCancel={() => setIsFormOpen(false)} 
        isLoading={isLoading}
      />

      <ConfirmModal 
        isOpen={!!categoryToDelete} 
        title={t('admin.categories.modals.deactivateTitle')} 
        message={t('admin.categories.modals.deactivateMessage', { name: categoryToDelete?.name })} 
        confirmText={t('admin.products.actions.deactivate')} 
        cancelText={t('admin.common.cancel')} 
        onConfirm={handleDeactivateConfirm} 
        onClose={() => setCategoryToDelete(null)} 
      />

      <ConfirmModal 
        isOpen={!!categoryToToggle} 
        title={categoryToToggle?.isActive !== false ? t('admin.categories.modals.deactivateTitle') : t('admin.categories.modals.activateTitle', { defaultValue: 'Activate Category' })} 
        message={categoryToToggle?.isActive !== false ? t('admin.categories.modals.deactivateMessage', { name: categoryToToggle?.name }) : t('admin.categories.modals.activateMessage', { name: categoryToToggle?.name, defaultValue: 'Are you sure you want to activate {{name}}?' })} 
        confirmText={categoryToToggle?.isActive !== false ? t('admin.products.actions.deactivate') : t('admin.products.actions.activate', { defaultValue: 'Activate' })} 
        cancelText={t('admin.common.cancel')} 
        onConfirm={handleConfirmToggle} 
        onClose={() => setCategoryToToggle(null)} 
      />
    </AdminLayout>
  );
};
