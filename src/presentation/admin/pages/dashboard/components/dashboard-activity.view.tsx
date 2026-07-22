import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';
import { DashboardActivityProps } from './dashboard-activity.types';

export const DashboardActivity: React.FC<DashboardActivityProps> = ({ orders, t }) => {
  const navigate = useNavigate();
  const recentOrders = orders.slice(0, 5);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm font-sans flex flex-col h-full">
      <div className="flex justify-between items-center mb-1">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">{t('admin.dashboard.activity.title')}</h2>
        <motion.button 
          whileHover={{ x: 3 }}
          onClick={() => navigate('/admin/orders')}
          className="flex items-center gap-1.5 text-xs font-bold text-[#FF6A00] hover:text-[#E55F00] transition-colors cursor-pointer"
        >
          {t('admin.dashboard.activity.viewAll')} <ArrowRight size={14} />
        </motion.button>
      </div>
      <p className="text-xs font-medium text-gray-500 mb-6">{t('admin.dashboard.activity.subtitle')}</p>

      {recentOrders.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400 text-sm font-semibold">
          {t('admin.dashboard.activity.noActivity')}
        </div>
      ) : (
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-4"
        >
          {recentOrders.map((order) => (
            <motion.div 
              key={order.id} 
              variants={item}
              className="group flex items-center justify-between gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
            >
              <div className="flex items-center gap-3 truncate">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center font-bold text-gray-700 shrink-0 text-xs uppercase shadow-sm">
                  {order.customer.slice(0, 2)}
                </div>
                <div className="truncate">
                  <p className="text-sm font-bold text-gray-900 truncate">{order.customer}</p>
                  <p className="text-[11px] font-medium text-gray-500 truncate mt-0.5">
                    {order.items.length} {t('admin.dashboard.activity.items')} • {order.items[0]?.name || 'Product'}
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                <p className="text-sm font-black text-gray-900">
                  {formatCurrency(order.total)}
                </p>
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  order.status === 'Delivered'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : order.status === 'Shipped'
                      ? 'bg-sky-100 text-sky-800 border border-sky-200'
                      : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}>
                  {order.status}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};
