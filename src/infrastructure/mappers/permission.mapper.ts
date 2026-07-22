import { RolePermission } from '@/domain/entities/role-permission.entity';

export interface ApiPermissionDto {
  id: string;
  role: string;
  menuKey: string;
  canView: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export class PermissionMapper {
  static toDomain(dto: ApiPermissionDto): RolePermission {
    return {
      id: dto.id,
      role: dto.role,
      menuKey: dto.menuKey,
      canView: dto.canView,
      canEdit: dto.canEdit,
      canDelete: dto.canDelete
    };
  }

  static toDomainList(dtos: ApiPermissionDto[]): RolePermission[] {
    return dtos.map(this.toDomain);
  }
}
