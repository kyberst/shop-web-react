import React from 'react';
import { motion } from 'motion/react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { DashboardWelcome } from './components/dashboard-welcome.component';
import { DashboardStats } from './components/dashboard-stats.component';
import { DashboardFunnel } from './components/dashboard-funnel.component';
import { DashboardActivity } from './components/dashboard-activity.component';
import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';
import { ProductResponseDto as Product } from '@/application/dtos/response/products/product.response.dto';
import { OrderResponseDto as Order } from '@/application/dtos/response/orders/order.response.dto';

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
