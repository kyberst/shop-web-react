import { apiClient } from '@/shared/http/api-client';
import { ApiUserResponseDto } from '@/application/dtos/response/users/api-user.response.dto';

export async function findAllUsers(): Promise<ApiUserResponseDto[]> {
  return await apiClient.get<ApiUserResponseDto[]>('/api/users');
}
