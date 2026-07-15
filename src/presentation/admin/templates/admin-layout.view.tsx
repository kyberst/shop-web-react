import React from 'react';
import { Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdminSidebar } from './components/admin-sidebar.component';
import { AdminMobileNav } from './components/admin-mobile-nav.component';
import { AdminLayoutViewProps } from './admin-layout-view.types';
import { NotificationBell } from '@/presentation/shared/components/notifications/notification-bell.component';

/**
 * Presentation component for the Admin Layout
 */
export const AdminLayoutView: React.FC<AdminLayoutViewProps> = ({
  children,
  mobileMenuOpen,
  setMobileMenuOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  user,
  t,
  navItems,
  activePath,
  handleLogout,
}) => {
  return (
    <div className="min-h-screen bg-[#F8F9FC] flex font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <AdminSidebar
        user={user}
        navItems={navItems}
        activePath={activePath}
        onLogout={handleLogout}
        t={t}
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Mobile Navigation */}
      <AdminMobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        user={user}
        navItems={navItems}
        activePath={activePath}
        onLogout={handleLogout}
        t={t}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-y-auto overflow-x-hidden">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="p-2 -ml-2 text-gray-500 hover:text-gray-900 md:hidden transition-colors"
            >
              <Menu size={22} />
            </button>
            
            <div className="hidden md:block">
               <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-1.5 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors border border-gray-200"
              >
                {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </motion.button>
            </div>

            <motion.h1 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-bold text-gray-900 tracking-tight"
            >
              {activePath === '/admin' ? 'Dashboard' : navItems.find(i => i.path === activePath)?.name || 'Admin'}
            </motion.h1>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell />
            <div className="h-8 w-px bg-gray-200 hidden sm:block mx-1"></div>
            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-gray-900 leading-none">{user?.name}</p>
                <p className="text-[10px] font-bold text-gray-500 mt-1 uppercase tracking-widest">
                  {user?.role ? t(`admin.roles.${user.role}`) : ''}
                </p>
              </div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {user?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 lg:p-10 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePath}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="max-w-7xl mx-auto"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
