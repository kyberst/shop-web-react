import React from 'react';
import { TFunction } from 'i18next';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { motion } from 'motion/react';
import { ShieldAlert, UserCog } from 'lucide-react';
import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';
import { UserRole } from '@/domain/enums/user-role.enum';
import { UserListTable } from './components/user-list-table.view';
import { MenuConfigCard } from './components/menu-config-card.view';
import { PermissionConfigCard } from './components/permission-config-card.view';

export interface AdminUsersViewProps {
  t: TFunction;
  state: {
    users: UserResponseDto[];
    isLoading: boolean;
    activeConfigTab: UserRole;
    rolePermissions: Record<UserRole, Record<string, { view: boolean; edit: boolean; delete: boolean }>>;
    salesMenus: string[];
    isReadOnly: boolean;
  };
  actions: {
    setActiveConfigTab: (tab: UserRole) => void;
    handleTogglePermission: (roleName: UserRole, menuName: string, option: 'view' | 'edit' | 'delete') => void;
    handleToggleSalesMenu: (path: string) => void;
    handleRoleChange: (userId: string, newRole: UserRole) => void;
  };
}

export const AdminUsersView = (props: AdminUsersViewProps) => {
  const { t, state, actions } = props;
  const {
    users,
    isLoading,
    activeConfigTab,
    rolePermissions,
    salesMenus,
    isReadOnly,
  } = state;

  const {
    setActiveConfigTab,
    handleTogglePermission,
    handleToggleSalesMenu,
    handleRoleChange,
  } = actions;

  return (
    <AdminLayout>
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="font-sans">
        {isReadOnly && (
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
