import React from 'react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { motion } from 'motion/react';
import { ShieldAlert, UserCog } from 'lucide-react';
import { useUsersHook } from './users.hook';
import { UserListTable } from './components/user-list-table.component';
import { MenuConfigCard } from './components/menu-config-card.component';
import { PermissionConfigCard } from './components/permission-config-card.component';

export const AdminUsersView = (props: ReturnType<typeof useUsersHook>) => {
  const {
    t,
    isReadOnly,
    users,
    isLoading,
    activeConfigTab,
    setActiveConfigTab,
    rolePermissions,
    salesMenus,
    handleTogglePermission,
    handleToggleSalesMenu,
    handleRoleChange,
  } = props;

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="font-sans">
        {isReadOnly() && (
          <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-850 px-5 py-4 rounded-xl flex items-center gap-3 text-sm font-medium shadow-2xs">
            <ShieldAlert size={20} className="text-blue-600 shrink-0 animate-pulse" />
            <div>
              <p className="font-bold text-blue-900">{t('admin.products.readOnlyMode', { defaultValue: 'Read-only mode' })}</p>
              <p className="text-blue-700 text-xs mt-0.5">{t('admin.products.readOnlyDesc', { defaultValue: 'You cannot make changes.' })}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <UserCog size={24} className="text-blue-600" /> 
              {t('admin.nav.users', { defaultValue: 'Users & Roles' })}
            </h1>
          </div>
        </div>

        <UserListTable
          t={t}
          isReadOnly={isReadOnly}
          users={users}
          isLoading={isLoading}
          handleRoleChange={handleRoleChange}
        />

        <MenuConfigCard
          t={t}
          salesMenus={salesMenus}
          handleToggleSalesMenu={handleToggleSalesMenu}
        />

        <PermissionConfigCard
          t={t}
          activeConfigTab={activeConfigTab}
          setActiveConfigTab={setActiveConfigTab}
          rolePermissions={rolePermissions}
          salesMenus={salesMenus}
          handleTogglePermission={handleTogglePermission}
        />
      </motion.div>
    </AdminLayout>
  );
};
