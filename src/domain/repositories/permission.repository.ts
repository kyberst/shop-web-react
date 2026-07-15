import { RolePermission } from '@/domain/entities/role-permission.entity';

export abstract class PermissionRepository {
  abstract findAll(): Promise<RolePermission[]>;
  abstract update(role: string, permissions: Partial<RolePermission>[]): Promise<void>;
}
