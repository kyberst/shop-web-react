import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { queryBus } from '@/shared/cqrs/query-bus';
import { commandBus } from '@/shared/cqrs/command-bus';
import { FindAllUsersQuery } from '@/application/use-cases/users/find-all-users.query';
import { UpdateUserRoleCommand } from '@/application/use-cases/users/update-user-role.command';
import { FindAllPermissionsQuery } from '@/application/use-cases/permissions/find-all-permissions.query';
import { UpdatePermissionsCommand } from '@/application/use-cases/permissions/update-permissions.command';
import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';
import { RolePermission } from '@/domain/entities/role-permission.entity';
import { MENU_KEY_TO_PATH, PATH_TO_MENU_KEY } from './users.utils';

export const useUsersHook = () => {
  const { useAuthStore } = useDependencies();
  const { t } = useTranslation();
  const { isReadOnly } = usePermissions();
  const { handleError } = useError();
  const { token } = useAuthStore();
  const [users, setUsers] = useState<UserResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeConfigTab, setActiveConfigTab] = useState<'admin' | 'sales' | 'user'>('sales');

  const [rolePermissions, setRolePermissions] = useState<any>({
    admin: {},
    sales: {},
    user: {}
  });

  const salesMenus = Object.keys(rolePermissions.sales || {})
    .filter(key => rolePermissions.sales[key].view)
    .map(key => MENU_KEY_TO_PATH[key])
    .filter(Boolean);

  const fetchPermissions = async () => {
    if (!token) return;
    try {
      const data = await queryBus.execute<FindAllPermissionsQuery, RolePermission[]>(new FindAllPermissionsQuery());
      const nested: Record<string, any> = { admin: {}, sales: {}, user: {} };
      data.forEach((p: RolePermission) => {
        if (!nested[p.role]) nested[p.role] = {};
        nested[p.role][p.menuKey] = {
          view: p.canView,
          edit: p.canEdit,
          delete: p.canDelete
        };
      });
      setRolePermissions(nested);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    }
  };

  const handleTogglePermission = async (roleName: string, menuName: string, option: 'view' | 'edit' | 'delete') => {
    if (roleName === 'admin' || !token) return;

    const newVal = !rolePermissions[roleName]?.[menuName]?.[option];

    if (option === 'view' && !newVal) {
      const menus = Object.keys(rolePermissions[roleName] || {});
      const activeViewCount = menus.reduce((count, key) => count + (rolePermissions[roleName][key].view ? 1 : 0), 0);
      if (activeViewCount <= 1) return;
    }

    const updatedMenuPerms = {
      ...(rolePermissions[roleName]?.[menuName] || { view: false, edit: false, delete: false }),
      [option]: newVal
    };

    if (option === 'view' && !newVal) {
      updatedMenuPerms.edit = false;
      updatedMenuPerms.delete = false;
    } else if ((option === 'edit' || option === 'delete') && newVal) {
      updatedMenuPerms.view = true;
    }

    const updatedRolePerms = { ...rolePermissions[roleName], [menuName]: updatedMenuPerms };
    setRolePermissions({ ...rolePermissions, [roleName]: updatedRolePerms });

    try {
      const permissionsToUpdate = Object.keys(updatedRolePerms).map(key => ({
        menuKey: key,
        canView: updatedRolePerms[key].view,
        canEdit: updatedRolePerms[key].edit,
        canDelete: updatedRolePerms[key].delete
      }));

      await commandBus.execute(new UpdatePermissionsCommand(roleName, permissionsToUpdate));
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
      await fetchPermissions();
    }
  };

  const handleToggleSalesMenu = (path: string) => {
    const key = PATH_TO_MENU_KEY[path];
    if (key) handleTogglePermission('sales', key, 'view');
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const data = await queryBus.execute<FindAllUsersQuery, UserResponseDto[]>(new FindAllUsersQuery());
      setUsers(data || []);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchPermissions();
  }, []);

  const handleRoleChange = async (userId: string, newRole: string) => {
    if (isReadOnly() || !token) return;
    setIsLoading(true);
    try {
      await commandBus.execute(new UpdateUserRoleCommand(userId, newRole));
      await fetchUsers();
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  return {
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
    handleRoleChange
  };
};
