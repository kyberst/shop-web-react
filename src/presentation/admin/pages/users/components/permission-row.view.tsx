import React from 'react';
import { TFunction } from 'i18next';
import { UserRole } from '@/domain/enums/user-role.enum';
import { MenuName } from '@/shared/constants/menu.constants';

interface PermissionRowProps {
  t: TFunction;
  activeConfigTab: UserRole;
  menuKey: string;
  menuLabel: string;
  perms: { view: boolean; edit: boolean; delete: boolean };
  salesMenus: string[];
  handleTogglePermission: (roleName: UserRole, menuName: string, option: 'view' | 'edit' | 'delete') => void;
}

export const PermissionRow: React.FC<PermissionRowProps> = ({
  t,
  activeConfigTab,
  menuKey,
  menuLabel,
  perms,
  salesMenus,
  handleTogglePermission,
}) => {
  const keyToPathMap: Record<string, string> = {
    [MenuName.DASHBOARD]: '/admin',
    [MenuName.PRODUCTS]: '/admin/products',
    [MenuName.CATEGORIES]: '/admin/categories',
    [MenuName.ORDERS]: '/admin/orders',
    [MenuName.AI_ASSISTANT]: '/admin/ai-assistant',
  };

  const menuPath = keyToPathMap[menuKey];
  const isSalesExcludedMenu = !!(activeConfigTab === UserRole.SALES && menuPath && !salesMenus.includes(menuPath));
  const isReadOnlyRole = activeConfigTab === UserRole.ADMIN;

  const isCheckedView = isReadOnlyRole ? true : (isSalesExcludedMenu ? false : perms.view);
  const isCheckedEdit = isReadOnlyRole ? true : (isSalesExcludedMenu ? false : perms.edit);
  const isCheckedDelete = isReadOnlyRole ? true : (isSalesExcludedMenu ? false : perms.delete);
  const isDisabled = isSalesExcludedMenu || isReadOnlyRole;

  return (
    <tr className={`hover:bg-gray-50/30 transition-colors ${isSalesExcludedMenu ? 'opacity-45 bg-gray-50/50' : ''} ${isReadOnlyRole ? 'bg-gray-50/20' : ''}`}>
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
};
