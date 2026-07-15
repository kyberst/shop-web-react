import React from 'react';
import { Lock } from 'lucide-react';

interface PermissionConfigCardProps {
  t: (key: string, options?: any) => string;
  activeConfigTab: 'admin' | 'sales' | 'user';
  setActiveConfigTab: (tab: 'admin' | 'sales' | 'user') => void;
  rolePermissions: Record<string, Record<string, { view: boolean; edit: boolean; delete: boolean }>>;
  salesMenus: string[];
  handleTogglePermission: (roleName: string, menuName: string, option: 'view' | 'edit' | 'delete') => void;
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
        {(['admin', 'sales', 'user'] as const).map((r) => (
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
        {activeConfigTab === 'admin' && (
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
                const menuLabel = menuKey === 'products' ? t('admin.nav.products')
                                : menuKey === 'categories' ? t('admin.nav.categories')
                                : menuKey === 'orders' ? t('admin.nav.orders')
                                : menuKey === 'users' ? t('admin.nav.users')
                                : menuKey === 'ai-assistant' ? t('admin.nav.aiAssistant')
                                : menuKey;
                
                const perms = rolePermissions[activeConfigTab][menuKey];

                const keyToPathMap: Record<string, string> = {
                  'dashboard': '/admin',
                  'products': '/admin/products',
                  'categories': '/admin/categories',
                  'orders': '/admin/orders',
                  'ai-assistant': '/admin/ai-assistant',
                };
                const menuPath = keyToPathMap[menuKey];
                const isSalesExcludedMenu = !!(activeConfigTab === 'sales' && menuPath && !salesMenus.includes(menuPath));
                const isReadOnlyRole = activeConfigTab === 'admin';

                const isCheckedView = isReadOnlyRole ? true : (isSalesExcludedMenu ? false : perms.view);
                const isCheckedEdit = isReadOnlyRole ? true : (isSalesExcludedMenu ? false : perms.edit);
                const isCheckedDelete = isReadOnlyRole ? true : (isSalesExcludedMenu ? false : perms.delete);
                const isDisabled = isSalesExcludedMenu || isReadOnlyRole;

                return (
                  <tr key={menuKey} className={`hover:bg-gray-50/30 transition-colors ${isSalesExcludedMenu ? 'opacity-45 bg-gray-50/50' : ''} ${isReadOnlyRole ? 'bg-gray-50/20' : ''}`}>
                    <td className="px-6 py-4 font-bold text-gray-900 capitalize">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${isSalesExcludedMenu ? 'bg-gray-300' : 'bg-blue-600'}`} />
                        <span className={isSalesExcludedMenu ? 'line-through text-gray-400' : ''}>{menuLabel}</span>
                        <span className="text-2xs text-gray-400 font-medium font-mono">({menuKey})</span>
                        {isSalesExcludedMenu && (
                          <span className="ml-2 bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.5 rounded text-3xs uppercase font-bold tracking-wider">
                            {t('admin.roles.disabledInMenuConfig', { defaultValue: 'Disabled in Menu Config' })}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isCheckedView}
                        disabled={isDisabled}
                        onChange={() => !isDisabled && handleTogglePermission(activeConfigTab, menuKey, 'view')}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isCheckedEdit}
                        disabled={isDisabled}
                        onChange={() => !isDisabled && handleTogglePermission(activeConfigTab, menuKey, 'edit')}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={isCheckedDelete}
                        disabled={isDisabled}
                        onChange={() => !isDisabled && handleTogglePermission(activeConfigTab, menuKey, 'delete')}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer disabled:cursor-not-allowed"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
