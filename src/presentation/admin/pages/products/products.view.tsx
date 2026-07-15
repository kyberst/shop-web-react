import React from 'react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, ShieldAlert } from 'lucide-react';
import { ProductFormModal } from './components/product-form-modal';
import { ConfirmModal } from './components/confirm-modal';
import { ProductRow } from './components/product-row';
import { AdminProductsViewProps } from './products-view.types';

export const AdminProductsView: React.FC<AdminProductsViewProps> = ({
  t,
  products,
  limit,
  setPageSize,
  currentPage,
  setCurrentPage,
  totalPages,
  categories,
  isReadOnly,
  editingProduct,
  isFormOpen,
  setIsFormOpen,
  productToDelete,
  setProductToDelete,
  productToToggle,
  setProductToToggle,
  handleEditClick,
  handleAddClick,
  handleFormSave,
  handleToggleActive,
  handleConfirmToggle,
  handleConfirmDelete,
  isLoading,
}) => {
  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="font-sans">
        {isReadOnly && (
          <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-850 px-5 py-4 rounded-xl flex items-center gap-3 text-sm font-medium shadow-2xs">
            <ShieldAlert size={20} className="text-blue-600 shrink-0 animate-pulse" />
            <div>
              <p className="font-bold text-blue-900">{t('admin.products.readOnlyMode')}</p>
              <p className="text-blue-700 text-xs mt-0.5">{t('admin.products.readOnlyDesc')}</p>
            </div>
          </div>
        )}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900">{t('admin.products.management')}</h1>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-2xs">
              <span>{t('admin.products.showAmount', { defaultValue: 'Show' })}:</span>
              <select
                className="outline-none cursor-pointer text-xs font-extrabold bg-transparent"
                value={limit}
                onChange={(e) => setPageSize(Number(e.target.value))}
              >
                {[5, 10, 20, 50].map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
          {!isReadOnly && (
            <button onClick={handleAddClick} className="flex items-center gap-2 bg-[#FF6A00] text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-[#E55F00] transition-colors shadow-xs cursor-pointer">
              <Plus size={18} /> {t('admin.products.addProduct')}
            </button>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-900 font-bold">
                <tr>
                  <th className="px-6 py-4">{t('admin.products.table.product')}</th>
                  <th className="px-6 py-4">{t('admin.products.table.category')}</th>
                  <th className="px-6 py-4">{t('admin.products.table.price')}</th>
                  <th className="px-6 py-4">{t('admin.products.table.status')}</th>
                  <th className="px-6 py-4 text-right">{t('admin.products.table.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                <AnimatePresence mode="popLayout">
                  {products.map((product, index) => (
                    <ProductRow
                      key={product.id}
                      index={index}
                      product={product}
                      isReadOnly={isReadOnly}
                      t={t}
                      onToggleActive={handleToggleActive}
                      onEditClick={handleEditClick}
                      onDeleteClick={setProductToDelete}
                    />
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {products.length === 0 && <div className="text-center py-12 text-gray-500 font-semibold">{t('admin.products.table.noProducts')}</div>}

          {totalPages > 1 && (
            <div className="flex justify-between items-center bg-gray-50 px-6 py-4 border-t border-gray-200 text-xs font-bold text-gray-600">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg disabled:opacity-50 transition-colors cursor-pointer"
              >
                {t('common.prev', { defaultValue: 'Previous' })}
              </button>
              <span>{t('common.pageOf', { defaultValue: 'Page {{current}} of {{total}}', current: currentPage, total: totalPages })}</span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg disabled:opacity-50 transition-colors cursor-pointer"
              >
                {t('common.next', { defaultValue: 'Next' })}
              </button>
            </div>
          )}
        </div>
      </motion.div>

      <ProductFormModal 
        isOpen={isFormOpen} 
        product={editingProduct} 
        categories={categories} 
        onSave={handleFormSave} 
        onCancel={() => setIsFormOpen(false)} 
        isLoading={isLoading}
      />

      <ConfirmModal 
        isOpen={!!productToDelete} 
        title={t('admin.products.modals.deactivateTitle')} 
        message={t('admin.products.modals.deactivateMessage', { name: productToDelete?.name })} 
        confirmText={t('admin.products.actions.deactivate')} 
        cancelText={t('admin.common.cancel')} 
        onConfirm={handleConfirmDelete} 
        onClose={() => setProductToDelete(null)} 
      />

      <ConfirmModal 
        isOpen={!!productToToggle} 
        title={productToToggle?.isActive ? t('admin.products.modals.deactivateTitle') : t('admin.products.modals.activateTitle', { defaultValue: 'Activate Product' })} 
        message={productToToggle?.isActive ? t('admin.products.modals.deactivateMessage', { name: productToToggle?.name }) : t('admin.products.modals.activateMessage', { name: productToToggle?.name, defaultValue: 'Are you sure you want to activate {{name}}?' })} 
        confirmText={productToToggle?.isActive ? t('admin.products.actions.deactivate') : t('admin.products.actions.activate', { defaultValue: 'Activate' })} 
        cancelText={t('admin.common.cancel')} 
        onConfirm={handleConfirmToggle} 
        onClose={() => setProductToToggle(null)} 
      />
    </AdminLayout>
  );
};
