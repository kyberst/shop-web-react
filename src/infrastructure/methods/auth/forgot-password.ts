import { apiClient } from '@/shared/http/api-client';
import { ForgotPasswordRequestDto } from '@/application/dtos/request/auth/forgot-password.request.dto';

export async function forgotPassword(email: string, newPassword?: string): Promise<void> {
  const payload: ForgotPasswordRequestDto = { email, newPassword };
  await apiClient.post<void>('/api/auth/forgot-password', payload);
}
