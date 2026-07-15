import { apiClient } from '@/shared/http/api-client';

export interface UpdatePermissionsDto {
  role: string;
  permissions: Array<{
    menuKey: string;
    canView: boolean;
    canEdit: boolean;
    canDelete: boolean;
  }>;
}

export async function updatePermissions(dto: UpdatePermissionsDto): Promise<void> {
  await apiClient.patch<void>('/api/role-permissions', dto);
}
