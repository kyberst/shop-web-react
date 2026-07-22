import React from 'react';
import { motion } from 'motion/react';
import { DashboardWelcomeProps } from './dashboard-welcome.types';

export const DashboardWelcome: React.FC<DashboardWelcomeProps> = ({ user, t }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-8 rounded-3xl border border-gray-100 shadow-sm gap-4 font-sans relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6A00]/5 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-700" />
      
      <div className="relative z-10">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">
          {t('admin.dashboard.welcomeBack')}, <span className="text-[#FF6A00]">{user?.name || 'Admin'}</span>
        </h1>
        <p className="text-gray-500 font-medium mt-1.5">{t('admin.dashboard.overview')}</p>
      </div>
      
      <motion.span 
        whileHover={{ scale: 1.05 }}
        className="relative z-10 bg-[#FF6A00] text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#FF6A00]/20"
      >
        {user?.role === 'admin' ? t('admin.roles.admin') : t('admin.roles.sales')}
      </motion.span>
    </motion.div>
  );
};
