import { apiClient } from '@/shared/http/api-client';
import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';

export const findAllUsers = async (): Promise<UserResponseDto[]> => {
  return apiClient.get<UserResponseDto[]>('/api/users');
};
