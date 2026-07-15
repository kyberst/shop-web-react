import { apiClient } from '@/shared/http/api-client';

export const updateUserRole = async (userId: string, role: string): Promise<void> => {
  return apiClient.patch<void>(`/api/users/${userId}/role`, { role });
};
