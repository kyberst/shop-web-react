import React from 'react';
import { TFunction } from 'i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { OrderItemResponseDto as OrderItem } from '@/application/dtos/response/orders/order-item.response.dto';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';
import { formatDate } from '@/shared/utils/formatters/format-date';

interface OrderDetailsModalProps {
  t: TFunction;
  selectedOrder: Order | null;
  setSelectedOrder: (order: Order | null) => void;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({
  t,
  selectedOrder,
  setSelectedOrder,
}) => {
  return (
    <AnimatePresence>
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm" 
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative border border-gray-100 font-sans z-10"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-black text-gray-900 tracking-tight">
                  {t('admin.orders.details.title', { id: selectedOrder.id })}
                </h3>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  {formatDate(selectedOrder.date)}
                </p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{t('admin.orders.details.customer')}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs font-black text-gray-500 shadow-sm">
                    {selectedOrder.customer.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{selectedOrder.customer}</p>
                    <p className="text-xs font-medium text-gray-500">{selectedOrder.customerEmail}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">{t('admin.orders.details.items', { defaultValue: 'Order Items' })}</p>
                <div className="max-h-48 overflow-y-auto pr-2 space-y-2.5 custom-scrollbar">
                  {selectedOrder.items?.map((item: OrderItem, idx: number) => (
                    <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-white border border-gray-100">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-800">{item.name}</span>
                        <span className="text-[10px] font-bold text-gray-400">{formatCurrency(item.price)} {t('admin.orders.details.each')}</span>
                      </div>
                      <span className="bg-gray-100 px-2 py-1 rounded-lg text-gray-900 font-black text-xs">x{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center p-5 rounded-2xl bg-[#FF6A00]/5 border border-[#FF6A00]/10 mb-6">
              <span className="text-xs font-black text-[#FF6A00] uppercase tracking-widest">{t('admin.orders.details.totalPaid')}</span>
              <span className="text-2xl font-black text-[#FF6A00] tracking-tighter">{formatCurrency(selectedOrder.total)}</span>
            </div>

            <button 
              onClick={() => setSelectedOrder(null)} 
              className="w-full py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-black rounded-2xl transition-all text-sm shadow-lg shadow-gray-200 active:scale-98 cursor-pointer"
            >
              {t('admin.orders.details.close')}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
