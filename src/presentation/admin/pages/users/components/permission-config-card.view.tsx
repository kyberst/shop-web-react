import React from 'react';
import { Lock } from 'lucide-react';
import { TFunction } from 'i18next';
import { PermissionRow } from './permission-row.view';
import { UserRole } from '@/domain/enums/user-role.enum';
import { MenuName } from '@/shared/constants/menu.constants';

interface PermissionConfigCardProps {
  t: TFunction;
  activeConfigTab: UserRole;
  setActiveConfigTab: (tab: UserRole) => void;
  rolePermissions: Record<string, Record<string, { view: boolean; edit: boolean; delete: boolean }>>;
  salesMenus: string[];
  handleTogglePermission: (roleName: UserRole, menuName: string, option: 'view' | 'edit' | 'delete') => void;
}

export const PermissionConfigCard: React.FC<PermissionConfigCardProps> = ({
  t,
  activeConfigTab,
  setActiveConfigTab,
  rolePermissions,
  salesMenus,
  handleTogglePermission,
}) => {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <Lock className="text-blue-600 animate-pulse" size={18} />
            {t('admin.roles.optionConfigTitle', { defaultValue: 'Role Actions & Permissions' })}
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            {t('admin.roles.optionConfigDesc', { defaultValue: 'Configure granular actions (View, Edit/Create, Delete/Activate) for each menu per role.' })}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-xl text-2xs font-bold self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
          {t('admin.roles.autoSaveNotice', { defaultValue: 'Saved & Synced Automatically' })}
        </div>
      </div>

      <div className="flex border-b border-gray-200 bg-white">
        {([UserRole.ADMIN, UserRole.SALES, UserRole.USER]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setActiveConfigTab(r)}
            className={`flex-1 py-3 text-xs font-bold border-b-2 transition-all capitalize ${
              activeConfigTab === r
                ? 'border-blue-600 text-blue-600 bg-blue-50/10'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {t(`admin.roles.${r}`)}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeConfigTab === UserRole.ADMIN && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
            <Lock className="text-amber-600 mt-0.5 shrink-0 animate-pulse" size={16} />
            <div>
              <p className="text-xs font-bold text-amber-900">
                {t('admin.roles.adminLockedTitle', { defaultValue: 'Administrator Role is Unrestricted' })}
              </p>
              <p className="text-2xs text-amber-700 mt-1 leading-relaxed">
                {t('admin.roles.adminLockedDesc', { defaultValue: 'The administrator role is assigned full absolute control. For security and system stability reasons, its settings cannot be restricted or edited.' })}
              </p>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium text-gray-600">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-900 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Menu</th>
                <th className="px-6 py-3 text-center">Ver (View)</th>
                <th className="px-6 py-3 text-center">Editar / Crear (Edit / Create)</th>
                <th className="px-6 py-3 text-center">Activar / Eliminar (Activate / Delete)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {Object.keys(rolePermissions[activeConfigTab] || {}).map((menuKey) => {
                const menuLabel = menuKey === MenuName.PRODUCTS ? t('admin.nav.products')
                                : menuKey === MenuName.CATEGORIES ? t('admin.nav.categories')
                                : menuKey === MenuName.ORDERS ? t('admin.nav.orders')
                                : menuKey === MenuName.USERS ? t('admin.nav.users')
                                : menuKey === MenuName.AI_ASSISTANT ? t('admin.nav.aiAssistant')
                                : menuKey;

                const perms = rolePermissions[activeConfigTab][menuKey];

                return (
                  <PermissionRow
                    key={menuKey}
                    t={t}
                    activeConfigTab={activeConfigTab}
                    menuKey={menuKey}
                    menuLabel={menuLabel}
                    perms={perms}
                    salesMenus={salesMenus}
                    handleTogglePermission={handleTogglePermission}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
