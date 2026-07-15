import { IQueryHandler } from '@/shared/cqrs/query-bus';
import { FindAllPermissionsQuery } from '@/application/use-cases/permissions/find-all-permissions.query';
import { PermissionRepository } from '@/domain/repositories/permission.repository';
import { RolePermission } from '@/domain/entities/role-permission.entity';

export class FindAllPermissionsHandler implements IQueryHandler<FindAllPermissionsQuery, RolePermission[]> {
  constructor(private permissionRepository: PermissionRepository) {}

  async execute(query: FindAllPermissionsQuery): Promise<RolePermission[]> {
    return this.permissionRepository.findAll();
  }
}
