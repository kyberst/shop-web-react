import { apiClient } from '@/shared/http/api-client';
import { RegisterRequestDto } from '@/application/dtos/request/auth/register.request.dto';
import { AuthResponseDto } from '@/application/dtos/response/auth/auth-response.dto';
import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';

export async function register(email: string, password: string, name: string): Promise<AuthUserResponseDto> {
  const payload: RegisterRequestDto = { email, password, name };
  const data = await apiClient.post<AuthResponseDto>('/api/auth/register', payload);
  
  return {
    id: data.user.id,
    email: data.user.email,
    name: data.user.name || name,
    role: data.user.role,
    token: data.token
  };
}
