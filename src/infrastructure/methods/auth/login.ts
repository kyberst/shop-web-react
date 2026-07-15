import { apiClient } from '@/shared/http/api-client';
import { LoginRequestDto } from '@/application/dtos/request/auth/login.request.dto';
import { AuthResponseDto } from '@/application/dtos/response/auth/auth-response.dto';
import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';

export async function login(email: string, password: string): Promise<AuthUserResponseDto> {
  const payload: LoginRequestDto = { email, password };
  const data = await apiClient.post<AuthResponseDto>('/api/auth/login', payload);
  
  return {
    id: data.user.id,
    email: data.user.email,
    name: data.user.name || '',
    role: data.user.role,
    token: data.token
  };
}
