import { apiClient } from '@/shared/http/api-client';
import { RolePermissionResponseDto } from '@/application/dtos/response/permissions/role-permission.response.dto';

export const findAllPermissions = async (): Promise<RolePermissionResponseDto[]> => {
  return apiClient.get<RolePermissionResponseDto[]>('/api/role-permissions');
};
