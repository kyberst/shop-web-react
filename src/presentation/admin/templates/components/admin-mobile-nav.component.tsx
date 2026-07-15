import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, LogOut, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdminMobileNavProps } from './admin-mobile-nav.types';

export const AdminMobileNav: React.FC<AdminMobileNavProps> = ({
  isOpen,
  onClose,
  user,
  navItems,
  activePath,
  onLogout,
  t,
}) => {
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl flex flex-col"
          >
            <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FF6A00] flex items-center justify-center shrink-0 shadow-md">
                  <span className="text-white font-black text-xl leading-none">A</span>
                </div>
                <span className="font-black text-gray-900 tracking-tighter text-lg">
                  ADMIN<span className="text-[#FF6A00]">HUB</span>
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-900 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {user && (
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                    {user.name?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 truncate">{user.name}</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {user.role ? t(`admin.roles.${user.role}`) : ''}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activePath === item.path
                      ? 'bg-[#FF6A00] text-white shadow-lg shadow-[#FF6A00]/20'
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  <span className={activePath === item.path ? 'text-white' : 'text-gray-400'}>
                    {item.icon}
                  </span>
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-100 space-y-1.5">
              <button
                onClick={() => {
                  onClose();
                  navigate('/');
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all"
              >
                <ChevronLeft size={20} />
                <span>{t('admin.nav.backToStore')}</span>
              </button>
              <button
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all"
              >
                <LogOut size={20} />
                <span>{t('admin.nav.signOut')}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
