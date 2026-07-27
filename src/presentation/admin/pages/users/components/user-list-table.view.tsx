import React from 'react';
import { TFunction } from 'i18next';
import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';
import { UserRole } from '@/domain/enums/user-role.enum';

interface UserListTableProps {
  t: TFunction;
  isReadOnly: boolean;
  users: UserResponseDto[];
  isLoading: boolean;
  handleRoleChange: (userId: string, newRole: UserRole) => void;
}

export const UserListTable: React.FC<UserListTableProps> = ({
  t,
  isReadOnly,
  users,
  isLoading,
  handleRoleChange,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 bg-gray-50 flex flex-col gap-2">
        <h3 className="font-bold text-gray-900 text-sm">{t('admin.roles.rulesTitle', { defaultValue: 'Role Access Rules:' })}</h3>
        <ul className="text-xs text-gray-600 list-disc list-inside space-y-1 font-medium">
          <li><strong>Admin:</strong> {t('admin.roles.adminDesc', { defaultValue: 'Has access to all menus and options.' })}</li>
          <li><strong>Sales:</strong> {t('admin.roles.salesDesc', { defaultValue: 'Cannot manage users. Can see products/orders/categories and use AI Assistant.' })}</li>
          <li><strong>Client:</strong> {t('admin.roles.clientDesc', { defaultValue: 'Only has access to Orders (Pedidos) and no other menus.' })}</li>
        </ul>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-white border-b border-gray-200 text-gray-900 font-bold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4 text-right">Access</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-medium">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-900">{user.name}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  {isReadOnly ? (
                    <span className="capitalize font-bold bg-gray-100 px-3 py-1 rounded-full text-xs">
                      {user.role ? t(`admin.roles.${user.role}`) : ''}
                    </span>
                  ) : user.role === UserRole.USER ? (
                    <span className="capitalize font-bold bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full text-xs">
                      {t('admin.roles.user')}
                    </span>
                  ) : (
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                      className="bg-white border border-gray-200 text-gray-800 text-xs font-bold capitalize rounded-lg focus:ring-blue-600 focus:border-blue-600 block p-2 shadow-sm transition-all"
                    >
                      <option value={UserRole.ADMIN}>{t('admin.roles.admin')}</option>
                      <option value={UserRole.SALES}>{t('admin.roles.sales')}</option>
                    </select>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-xs text-gray-400 font-bold">
                    {user.role === UserRole.ADMIN 
                      ? t('admin.roles.accessAll') 
                      : user.role === UserRole.SALES 
                        ? t('admin.roles.accessSales') 
                        : t('admin.roles.accessClient')
                    }
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {users.length === 0 && !isLoading && <div className="text-center py-12 text-gray-500 font-semibold">No users found.</div>}
      {isLoading && <div className="text-center py-6 text-gray-400 font-semibold animate-pulse">Loading...</div>}
    </div>
  );
};
