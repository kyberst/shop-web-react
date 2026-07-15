import React from 'react';
import { TrendingUp, ShoppingCart, Package, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { formatCurrency } from '@/shared/utils/formatters/format-currency';
import { DashboardStatsProps } from './dashboard-stats.types';

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  totalSales,
  totalOrders,
  activeProductsCount,
  uniqueCustomersCount,
  t,
}) => {
  const formattedSales = formatCurrency(totalSales);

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const stats = [
    {
      title: t('admin.dashboard.stats.totalSales'),
      value: formattedSales,
      desc: t('admin.dashboard.stats.totalSalesDesc'),
      icon: <TrendingUp size={24} />,
      bgColor: 'bg-orange-50',
      textColor: 'text-[#FF6A00]'
    },
    {
      title: t('admin.dashboard.stats.totalOrders'),
      value: totalOrders,
      desc: t('admin.dashboard.stats.totalOrdersDesc'),
      icon: <ShoppingCart size={24} />,
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: t('admin.dashboard.stats.activeProducts'),
      value: activeProductsCount,
      desc: t('admin.dashboard.stats.activeProductsDesc'),
      icon: <Package size={24} />,
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: t('admin.dashboard.stats.uniqueCustomers'),
      value: uniqueCustomersCount,
      desc: t('admin.dashboard.stats.uniqueCustomersDesc'),
      icon: <Users size={24} />,
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans"
    >
      {stats.map((stat, index) => (
        <motion.div 
          key={index}
          variants={item}
          whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
          className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between transition-all"
        >
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.title}</p>
            <h3 className="text-2xl font-black text-gray-900 mt-2 tracking-tight">{stat.value}</h3>
            <p className="text-[11px] text-gray-500 mt-1 truncate max-w-[120px]">{stat.desc}</p>
          </div>
          <div className={`p-4 ${stat.bgColor} ${stat.textColor} rounded-2xl shrink-0 shadow-inner`}>
            {stat.icon}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
