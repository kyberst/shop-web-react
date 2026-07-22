import React from 'react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { motion } from 'motion/react';
import { ShieldAlert, Plus } from 'lucide-react';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { AdminOrdersViewProps } from './orders-view.types';
import { OrdersTable } from './components/orders-table.component';
import { OrderDetailsModal } from './components/order-details-modal.component';
import { CreateManualOrderModal } from './components/create-manual-order-modal.view';

/**
 * Presentation component for the Admin Orders page
 */
export const AdminOrdersView: React.FC<AdminOrdersViewProps> = ({
  t,
  state,
  actions,
}) => {
  const {
    user, filteredOrders, limit, currentPage, totalPages, selectedOrder,
    isCreateModalOpen, isLoading
  } = state;

  const {
    setPageSize, setCurrentPage, handleStatusChange, getStatusColor,
    setSelectedOrder, setIsCreateModalOpen, onOrderCreated
  } = actions;

  const { canCreate } = usePermissions();
  const canCreateOrders = canCreate('orders');

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="font-sans">
        {user?.role === 'sales' && (
          <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-800 px-5 py-4 rounded-xl flex items-center gap-3 text-sm font-medium shadow-2xs">
            <ShieldAlert size={20} className="text-blue-600 shrink-0" />
            <div>
              <p className="font-bold text-blue-900">{t('admin.products.readOnlyMode')}</p>
              <p className="text-blue-700 text-xs mt-0.5">{t('admin.orders.readOnlyDesc')}</p>
            </div>
          </div>
        )}
        {user?.role === 'user' && (
          <div className="mb-6 bg-orange-50 border border-orange-200 text-orange-800 px-5 py-4 rounded-xl flex items-center gap-3 text-sm font-medium shadow-2xs">
            <ShieldAlert size={20} className="text-orange-600 shrink-0" />
            <div>
              <p className="font-bold text-orange-900">{t('admin.orders.myOrdersPanel')}</p>
              <p className="text-orange-750 text-xs mt-0.5">{t('admin.orders.myOrdersDesc')}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {user?.role === 'user' ? t('admin.orders.myOrders') : t('admin.orders.management')}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            {canCreateOrders && (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-xs font-extrabold transition-all shadow-md active:scale-98 cursor-pointer"
              >
                <Plus size={16} />
                {t('admin.orders.manual.createBtn', { defaultValue: 'Crear Orden Manual' })}
              </button>
            )}
            <div className="flex items-center gap-2 text-xs font-bold text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-2xs">
              <span>{t('admin.products.showAmount', { defaultValue: 'Show' })}:</span>
              <select
                className="outline-none cursor-pointer text-xs font-extrabold bg-transparent"
                value={limit}
                onChange={(e) => setPageSize(Number(e.target.value))}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
        </div>

        <OrdersTable
          t={t}
          user={user}
          filteredOrders={filteredOrders}
          handleStatusChange={handleStatusChange}
          getStatusColor={getStatusColor}
          setSelectedOrder={setSelectedOrder}
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </motion.div>

      <OrderDetailsModal
        t={t}
        selectedOrder={selectedOrder}
        setSelectedOrder={setSelectedOrder}
      />

      <CreateManualOrderModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onOrderCreated={onOrderCreated}
        t={t}
      />
    </AdminLayout>
  );
};
