import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdminSidebarProps } from './admin-sidebar.types';

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  user,
  navItems,
  activePath,
  onLogout,
  t,
  isCollapsed,
  onToggle,
}) => {
  const navigate = useNavigate();

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="hidden md:flex flex-col bg-white border-r border-gray-200 h-screen sticky top-0 z-50 transition-all duration-300 ease-in-out shadow-[4px_0_24px_rgba(0,0,0,0.02)]"
    >
      <div className="flex flex-col h-full overflow-hidden">
        {/* Brand / Logo Area */}
        <div className="h-16 flex items-center px-6 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF6A00] flex items-center justify-center shrink-0 shadow-md shadow-[#FF6A00]/20">
               <span className="text-white font-black text-xl leading-none">A</span>
            </div>
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-black text-gray-900 tracking-tighter text-lg"
                >
                  ADMIN<span className="text-[#FF6A00]">HUB</span>
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* User Profile Summary */}
        <div className={`p-4 mx-4 my-6 rounded-2xl bg-gray-50 border border-gray-100 transition-all duration-300 ${isCollapsed ? 'opacity-0 scale-95 pointer-events-none absolute' : 'opacity-100 scale-100'}`}>
          {user && (
             <div className="flex flex-col gap-1">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                 {user.role ? t(`admin.roles.${user.role}`) : ''}
               </p>
               <h3 className="text-sm font-bold text-gray-900 truncate">{user.name}</h3>
               <div className="mt-2 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
                  <span className="text-[10px] font-bold text-green-600 uppercase tracking-tighter">Online Now</span>
               </div>
             </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1.5 overflow-y-auto custom-scrollbar">
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 relative ${
                activePath === item.path
                  ? 'bg-[#FF6A00] text-white shadow-lg shadow-[#FF6A00]/20'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${activePath === item.path ? 'text-white' : 'text-gray-400 group-hover:text-[#FF6A00]'}`}>
                {item.icon}
              </div>
              
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -5 }}
                    className="truncate"
                  >
                    {item.name}
                  </motion.span>
                )}
              </AnimatePresence>

              {activePath === item.path && !isCollapsed && (
                 <motion.div 
                  layoutId="activeNav"
                  className="absolute right-3 w-1.5 h-1.5 rounded-full bg-white/40"
                 />
              )}
            </Link>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-gray-100 space-y-1 bg-white">
          <button
            onClick={() => navigate('/')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all group ${isCollapsed ? 'justify-center' : ''}`}
            title={t('admin.nav.backToStore')}
          >
            <ChevronLeft size={20} className="shrink-0 transition-transform group-hover:-translate-x-0.5" />
            {!isCollapsed && <span>{t('admin.nav.backToStore')}</span>}
          </button>
          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all group ${isCollapsed ? 'justify-center' : ''}`}
            title={t('admin.nav.signOut')}
          >
            <LogOut size={20} className="shrink-0 transition-transform group-hover:scale-110" />
            {!isCollapsed && <span>{t('admin.nav.signOut')}</span>}
          </button>
        </div>
      </div>
    </motion.aside>
  );
};
