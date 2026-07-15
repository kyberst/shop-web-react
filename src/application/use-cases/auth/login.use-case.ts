import { AuthRepository } from '@/domain/repositories/auth.repository';
import { AuthUserResponseDto as AuthUser } from '@/application/dtos/response/auth/auth-user.response.dto';
import { LoginRequestDto } from '@/application/dtos/request/auth/login.request.dto';

/**
 * Use case to handle User Login (Application Layer)
 */
export class LoginUseCase {
  constructor(private loginRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<AuthUser> {
        
    const session = await this.loginRepository.login(email, password);
    
    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: session.user.role,
      token: session.token
    };
  }
}
