import { SecurityDependencies } from '@/shared/interfaces/dependencies/security-dependencies.interface';
import { ApiPermissionRepository } from '@/infrastructure/repositories/api-permission.repository';
import { apiClient } from '@/shared/http/api-client';
import { FindAllPermissionsUseCase } from '@/application/use-cases/permissions/find-all-permissions.use-case';
import { UpdatePermissionsUseCase } from '@/application/use-cases/permissions/update-permissions.use-case';

let permissionRepoInstance: ApiPermissionRepository | null = null;

const getPermissionRepo = () => {
  if (!permissionRepoInstance) permissionRepoInstance = new ApiPermissionRepository(apiClient);
  return permissionRepoInstance;
};

let findAllPermissionsUseCaseInstance: FindAllPermissionsUseCase | null = null;
let updatePermissionsUseCaseInstance: UpdatePermissionsUseCase | null = null;

export const securityDependencies: SecurityDependencies = {
  get findAllPermissionsUseCase() {
    if (!findAllPermissionsUseCaseInstance) findAllPermissionsUseCaseInstance = new FindAllPermissionsUseCase(getPermissionRepo());
    return findAllPermissionsUseCaseInstance;
  },
  get updatePermissionsUseCase() {
    if (!updatePermissionsUseCaseInstance) updatePermissionsUseCaseInstance = new UpdatePermissionsUseCase(getPermissionRepo());
    return updatePermissionsUseCaseInstance;
  },
};
