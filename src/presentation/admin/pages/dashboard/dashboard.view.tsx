import React from 'react';
import { motion } from 'motion/react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { DashboardWelcome } from './components/dashboard-welcome.view';
import { DashboardStats } from './components/dashboard-stats.view';
import { DashboardFunnel } from './components/dashboard-funnel.view';
import { DashboardActivity } from './components/dashboard-activity.view';
import { AuthUser } from '@/shared/types/auth.types';
import { Product } from '@/domain/entities/product.entity';
import { Order } from '@/domain/entities/order.entity';

import { AdminDashboardViewProps } from './dashboard-view.types';

/**
 * Presentation component for the Admin Dashboard
 */
export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  t,
  user,
  orders,
  totalSales,
  activeProductsCount,
  uniqueCustomersCount,
}) => {
  return (
    <AdminLayout>
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="font-sans space-y-8"
      >
        <DashboardWelcome user={user} t={t} />

        <DashboardStats 
          totalSales={totalSales}
          totalOrders={orders.length}
          activeProductsCount={activeProductsCount}
          uniqueCustomersCount={uniqueCustomersCount}
          t={t}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <DashboardFunnel orders={orders} t={t} />
          </div>
          <div className="lg:col-span-2">
            <DashboardActivity orders={orders} t={t} />
          </div>
        </div>
      </motion.div>
    </AdminLayout>
  );
};
