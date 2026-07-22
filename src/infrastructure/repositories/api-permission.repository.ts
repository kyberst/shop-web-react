import { PermissionRepository } from '@/domain/repositories/permission.repository';
import { RolePermission } from '@/domain/entities/role-permission.entity';
import { IHttpClient } from '@/shared/interfaces/core/http-client.interface';
import { PermissionMapper, ApiPermissionDto } from '@/infrastructure/mappers/permission.mapper';

export class ApiPermissionRepository implements PermissionRepository {
  constructor(private httpClient: IHttpClient) {}

  async findAll(): Promise<RolePermission[]> {
    const dtos = await this.httpClient.get<ApiPermissionDto[]>('/api/role-permissions');
    return PermissionMapper.toDomainList(dtos);
  }

  async update(role: string, permissions: Partial<RolePermission>[]): Promise<void> {
    const dtoPermissions = permissions.map(p => ({
      menuKey: p.menuKey!,
      canView: p.canView!,
      canEdit: p.canEdit!,
      canDelete: p.canDelete!
    }));
    await this.httpClient.patch<void>('/api/role-permissions', { role, permissions: dtoPermissions });
  }
}
