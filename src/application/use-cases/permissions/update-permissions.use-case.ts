import { PermissionRepository } from '@/domain/repositories/permission.repository';
import { RolePermission } from '@/domain/entities/role-permission.entity';

export class UpdatePermissionsUseCase {
  constructor(private permissionRepository: PermissionRepository) {}

  async execute(role: string, permissions: Partial<RolePermission>[]): Promise<void> {
    return await this.permissionRepository.update(role, permissions);
  }
}
