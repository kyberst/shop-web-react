import { PermissionRepository } from '@/domain/repositories/permission.repository';
import { RolePermission } from '@/domain/entities/role-permission.entity';
import { findAllPermissions } from '@/infrastructure/methods/permissions/find-all';
import { updatePermissions } from '@/infrastructure/methods/permissions/update';

export class ApiPermissionRepository implements PermissionRepository {
  async findAll(): Promise<RolePermission[]> {
    return await findAllPermissions();
  }

  async update(role: string, permissions: Partial<RolePermission>[]): Promise<void> {
    const dtoPermissions = permissions.map(p => ({
      menuKey: p.menuKey!,
      canView: p.canView!,
      canEdit: p.canEdit!,
      canDelete: p.canDelete!
    }));
    await updatePermissions({ role, permissions: dtoPermissions });
  }
}
