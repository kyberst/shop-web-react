import { apiClient } from '@/shared/http/api-client';

export async function updateUserRole(userId: string, role: string): Promise<void> {
  await apiClient.patch<void>(`/api/users/${userId}/role`, { role });
}
