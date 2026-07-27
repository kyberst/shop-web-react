import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePermissions } from '@/presentation/shared/hooks/use-permissions.hook';
import { useError } from '@/presentation/shared/hooks/use-error.hook';
import { useDependencies } from '@/shared/context/dependencies.context';
import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';
import { RolePermission } from '@/domain/entities/role-permission.entity';
import { MENU_KEY_TO_PATH, PATH_TO_MENU_KEY } from './users.utils';
import { UserRole } from '@/domain/enums/user-role.enum';

export const useUsersHook = () => {
  const { auth, security } = useDependencies();
  const { 
    authStore, 
    findAllUsersUseCase, 
    updateUserRoleUseCase 
  } = auth;
  const { 
    findAllPermissionsUseCase, 
    updatePermissionsUseCase 
  } = security;
  const { t } = useTranslation();
  const { isReadOnly } = usePermissions();
  const { handleError } = useError();
  const token = authStore.useToken();
  const [users, setUsers] = useState<UserResponseDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeConfigTab, setActiveConfigTab] = useState<UserRole>(UserRole.SALES);

  type RolePermissionsState = Record<UserRole, Record<string, { view: boolean; edit: boolean; delete: boolean }>>;

  const [rolePermissions, setRolePermissions] = useState<RolePermissionsState>({
    [UserRole.ADMIN]: {},
    [UserRole.SALES]: {},
    [UserRole.USER]: {}
  });

  const salesMenus = Object.keys(rolePermissions[UserRole.SALES] || {})
    .filter(key => rolePermissions[UserRole.SALES][key].view)
    .map(key => MENU_KEY_TO_PATH[key])
    .filter(Boolean);

  const fetchPermissions = async () => {
    if (!token) return;
    try {
      const data = await findAllPermissionsUseCase.execute();
      const nested: RolePermissionsState = { [UserRole.ADMIN]: {}, [UserRole.SALES]: {}, [UserRole.USER]: {} };
      data.forEach((p: RolePermission) => {
        const role = p.role as UserRole;
        if (!nested[role]) nested[role] = {};
        nested[role][p.menuKey] = {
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

  const handleTogglePermission = async (roleName: UserRole, menuName: string, option: 'view' | 'edit' | 'delete') => {
    if (roleName === UserRole.ADMIN || !token) return;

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

      await updatePermissionsUseCase.execute(roleName, permissionsToUpdate);
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
      await fetchPermissions();
    }
  };

  const handleToggleSalesMenu = (path: string) => {
    const key = PATH_TO_MENU_KEY[path];
    if (key) handleTogglePermission(UserRole.SALES, key, 'view');
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const data = await findAllUsersUseCase.execute();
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

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    if (isReadOnly() || !token) return;
    setIsLoading(true);
    try {
      await updateUserRoleUseCase.execute(userId, newRole);
      await fetchUsers();
    } catch (err) {
      handleError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsLoading(false);
    }
  };

  const state = {
    users,
    isLoading,
    activeConfigTab,
    rolePermissions,
    salesMenus,
    isReadOnly: isReadOnly(),
  };

  const actions = {
    setActiveConfigTab,
    handleTogglePermission,
    handleToggleSalesMenu,
    handleRoleChange
  };

  return {
    t,
    state,
    actions
  };
};
