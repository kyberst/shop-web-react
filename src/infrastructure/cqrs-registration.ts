import { queryBus } from '@/shared/cqrs/query-bus';
import { commandBus } from '@/shared/cqrs/command-bus';
import { ApiUserRepository } from './repositories/api-user.repository';
import { ApiPermissionRepository } from './repositories/api-permission.repository';
import { FindAllUsersHandler } from '@/application/use-cases/users/find-all-users.handler';
import { UpdateUserRoleHandler } from '@/application/use-cases/users/update-user-role.handler';
import { FindAllPermissionsHandler } from '@/application/use-cases/permissions/find-all-permissions.handler';
import { UpdatePermissionsHandler } from '@/application/use-cases/permissions/update-permissions.handler';

export const registerHandlers = () => {
  const userRepository = new ApiUserRepository();
  const permissionRepository = new ApiPermissionRepository();

  queryBus.register('FindAllUsersQuery', new FindAllUsersHandler(userRepository));
  commandBus.register('UpdateUserRoleCommand', new UpdateUserRoleHandler(userRepository));
  
  queryBus.register('FindAllPermissionsQuery', new FindAllPermissionsHandler(permissionRepository));
  commandBus.register('UpdatePermissionsCommand', new UpdatePermissionsHandler(permissionRepository));
};
