import { FindAllPermissionsUseCase } from '@/application/use-cases/permissions/find-all-permissions.use-case';
import { UpdatePermissionsUseCase } from '@/application/use-cases/permissions/update-permissions.use-case';

export interface SecurityDependencies {
  findAllPermissionsUseCase: FindAllPermissionsUseCase;
  updatePermissionsUseCase: UpdatePermissionsUseCase;
}
