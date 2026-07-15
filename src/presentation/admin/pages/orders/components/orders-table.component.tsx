import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye } from 'lucide-react';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';
import { getStatusIcon } from '../logic/status-utils';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';
import { formatDate } from '@/shared/utils/formatters/format-date';

interface OrdersTableProps {
  t: (key: string, options?: any) => string;
  user: AuthUser | null;
  filteredOrders: Order[];
  handleStatusChange: (id: string, status: string) => void;
  getStatusColor: (status: string) => string;
  setSelectedOrder: (order: Order | null) => void;
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}

export const OrdersTable: React.FC<OrdersTableProps> = ({
  t,
  user,
  filteredOrders,
  handleStatusChange,
  getStatusColor,
  setSelectedOrder,
  totalPages,
  currentPage,
  setCurrentPage,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 border-b border-gray-200 text-gray-900 font-bold">
            <tr>
              <th className="px-6 py-4">{t('admin.orders.table.orderId')}</th>
              <th className="px-6 py-4">{t('admin.orders.table.date')}</th>
              <th className="px-6 py-4">{t('admin.orders.table.customer')}</th>
              <th className="px-6 py-4">{t('admin.orders.table.total')}</th>
              <th className="px-6 py-4">{t('admin.orders.table.status')}</th>
              <th className="px-6 py-4 text-right">{t('admin.orders.table.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            <AnimatePresence mode="popLayout">
              {filteredOrders.map((order, index) => (
                <motion.tr 
                  key={order.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors group"
                >
                  <td className="px-6 py-4 font-bold text-gray-900">
                    <span className="text-[#FF6A00]/70 text-[10px] font-black mr-1">#</span>
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-gray-500">{formatDate(order.date)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-500 border border-gray-200 uppercase">
                        {order.customer.slice(0, 2)}
                      </div>
                      <span className="font-bold text-gray-900">{order.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-black text-gray-900">{formatCurrency(order.total)}</td>
                  <td className="px-6 py-4">
                    {user?.role === 'admin' ? (
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className="bg-white border border-gray-200 text-gray-800 text-[10px] font-black uppercase tracking-wider rounded-lg focus:ring-[#FF6A00] focus:border-[#FF6A00] block p-1.5 shadow-sm transition-all hover:border-[#FF6A00]/50"
                      >
                        <option value="Pending">{t('admin.orders.status.pending')}</option>
                        <option value="Shipped">{t('admin.orders.status.shipped')}</option>
                        <option value="Delivered">{t('admin.orders.status.delivered')}</option>
                      </select>
                    ) : (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{t(`admin.orders.status.${order.status.toLowerCase()}`)}</span>
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button 
                        onClick={() => setSelectedOrder(order)} 
                        className="p-2 text-gray-400 hover:text-[#FF6A00] hover:bg-[#FF6A00]/10 rounded-lg transition-all cursor-pointer active:scale-90"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
      {filteredOrders.length === 0 && <div className="text-center py-12 text-gray-500 font-semibold">{t('admin.orders.table.noOrders')}</div>}

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center bg-gray-50 px-6 py-4 border-t border-gray-200 text-xs font-bold text-gray-600">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-lg disabled:opacity-50 transition-colors cursor-pointer"
          >
            {t('common.prev', { defaultValue: 'Previous' })}
          </button>
          <span>
            {t('common.pageOf', { defaultValue: 'Page {{current}} of {{total}}', current: currentPage, total: totalPages })}
          </span>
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
  );
};
