import { apiClient } from '@/shared/http/api-client';
import { RolePermissionResponseDto } from '@/application/dtos/response/permissions/role-permission.response.dto';

export async function findAllPermissions(): Promise<RolePermissionResponseDto[]> {
  return await apiClient.get<RolePermissionResponseDto[]>('/api/role-permissions');
}
