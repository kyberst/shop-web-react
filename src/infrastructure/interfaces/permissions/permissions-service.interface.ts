import { RolePermissionResponseDto } from '@/application/dtos/response/permissions/role-permission.response.dto';
import { UpdateRolePermissionsRequestDto } from '@/application/dtos/request/permissions/update-role-permissions.request.dto';

export interface IPermissionsService {
  findAll(): Promise<RolePermissionResponseDto[]>;
  update(dto: UpdateRolePermissionsRequestDto): Promise<void>;
}
