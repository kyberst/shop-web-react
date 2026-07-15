import { apiClient } from '@/shared/http/api-client';
import { UpdateRolePermissionsRequestDto } from '@/application/dtos/request/permissions/update-role-permissions.request.dto';

export const updatePermissions = async (dto: UpdateRolePermissionsRequestDto): Promise<void> => {
  return apiClient.patch<void>('/api/role-permissions', dto);
};
