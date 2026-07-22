import React from 'react';
import { TFunction } from 'i18next';
import { LayoutDashboard, Package, Tags, ShoppingCart, Sparkles } from 'lucide-react';

interface MenuConfigCardProps {
  t: TFunction;
  salesMenus: string[];
  handleToggleSalesMenu: (path: string) => void;
}

export const MenuConfigCard: React.FC<MenuConfigCardProps> = ({
  t,
  salesMenus,
  handleToggleSalesMenu,
}) => {
  const menusList = [
    { path: '/admin', label: t('admin.nav.dashboard'), icon: LayoutDashboard },
    { path: '/admin/products', label: t('admin.nav.products'), icon: Package },
    { path: '/admin/categories', label: t('admin.nav.categories'), icon: Tags },
    { path: '/admin/orders', label: t('admin.nav.orders'), icon: ShoppingCart },
    { path: '/admin/ai-assistant', label: t('admin.nav.aiAssistant'), icon: Sparkles },
  ];

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
            <Sparkles className="text-blue-600 animate-pulse" size={18} />
            {t('admin.roles.salesMenuConfigTitle', { defaultValue: 'Sales Role Menu Configuration' })}
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            {t('admin.roles.salesMenuConfigDesc', { defaultValue: 'Select the menus that the Sales role can access. At least one option must remain active within their allowed permissions.' })}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-xl text-2xs font-bold self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
          {t('admin.roles.autoSaveNotice', { defaultValue: 'Saved & Synced Automatically' })}
        </div>
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {menusList.map((menu) => {
          const IconComp = menu.icon;
          const isChecked = salesMenus.includes(menu.path);
          const isOnlyOneLeft = salesMenus.length === 1 && isChecked;
          return (
            <div
              key={menu.path}
              onClick={() => !isOnlyOneLeft && handleToggleSalesMenu(menu.path)}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                isChecked
                  ? 'bg-blue-50/50 border-blue-200 shadow-xs'
                  : 'bg-white border-gray-100 hover:border-gray-200'
              } ${isOnlyOneLeft ? 'opacity-80 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isChecked ? 'bg-blue-100 text-blue-600' : 'bg-gray-50 text-gray-400'}`}>
                  <IconComp size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{menu.label}</p>
                  <p className="text-2xs text-gray-400 font-medium">{menu.path}</p>
                </div>
              </div>
              <div>
                <input
                  type="checkbox"
                  checked={isChecked}
                  disabled={isOnlyOneLeft}
                  onChange={() => {}} // handled by container onClick
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 cursor-pointer disabled:cursor-not-allowed"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
