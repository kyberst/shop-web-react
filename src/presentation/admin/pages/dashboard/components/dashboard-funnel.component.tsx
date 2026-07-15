import React from 'react';
import { Clock, Truck, CheckCircle } from 'lucide-react';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

import { DashboardFunnelProps } from './dashboard-funnel.types';

export const DashboardFunnel: React.FC<DashboardFunnelProps> = ({ orders, t }) => {
  const pendingOrders = orders.filter(o => o.status === 'Pending');
  const shippedOrders = orders.filter(o => o.status === 'Shipped');
  const deliveredOrders = orders.filter(o => o.status === 'Delivered');

  const totalCount = orders.length || 1;
  const pendingPercent = Math.round((pendingOrders.length / totalCount) * 100);
  const shippedPercent = Math.round((shippedOrders.length / totalCount) * 100);
  const deliveredPercent = Math.round((deliveredOrders.length / totalCount) * 100);

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs font-sans">
      <h2 className="text-lg font-bold text-gray-900 mb-2">{t('admin.dashboard.charts.funnel')}</h2>
      <p className="text-xs text-gray-500 mb-6">{t('admin.dashboard.charts.metricsHint')}</p>
      
      <div className="space-y-5">
        {/* Pending */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-1">
            <span className="flex items-center gap-2">
              <Clock size={14} className="text-amber-500" /> 
              {t('admin.dashboard.charts.pending')}
            </span>
            <span>{pendingOrders.length} ({pendingPercent}%)</span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${pendingPercent}%` }} 
            />
          </div>
        </div>

        {/* Shipped */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-1">
            <span className="flex items-center gap-2">
              <Truck size={14} className="text-blue-500" /> 
              {t('admin.dashboard.charts.shipped')}
            </span>
            <span>{shippedOrders.length} ({shippedPercent}%)</span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-blue-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${shippedPercent}%` }} 
            />
          </div>
        </div>

        {/* Delivered */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-1">
            <span className="flex items-center gap-2">
              <CheckCircle size={14} className="text-green-500" /> 
              {t('admin.dashboard.charts.delivered')}
            </span>
            <span>{deliveredOrders.length} ({deliveredPercent}%)</span>
          </div>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-green-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${deliveredPercent}%` }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
