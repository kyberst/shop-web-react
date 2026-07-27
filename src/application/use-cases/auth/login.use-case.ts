import { AuthRepository } from '@/domain/repositories/auth.repository';
import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';

/**
 * Use case to handle User Login (Application Layer)
 */
export class LoginUseCase {
  constructor(private loginRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<AuthUserResponseDto> {
        
    const session = await this.loginRepository.login(email, password);
    
    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: session.user.role,
      token: session.token,
    };
  }
}
