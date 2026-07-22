import { PermissionRepository } from '@/domain/repositories/permission.repository';
import { RolePermission } from '@/domain/entities/role-permission.entity';

export class FindAllPermissionsUseCase {
  constructor(private permissionRepository: PermissionRepository) {}

  async execute(): Promise<RolePermission[]> {
    return await this.permissionRepository.findAll();
  }
}
