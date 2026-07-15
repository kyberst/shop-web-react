import { RolePermission } from '@/domain/entities/role-permission.entity';

export interface IPermissionRepository {
  findAll(): Promise<RolePermission[]>;
  update(role: string, permissions: Partial<RolePermission>[]): Promise<void>;
}
