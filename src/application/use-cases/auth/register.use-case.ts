import { AuthRepository } from '@/domain/repositories/auth.repository';
import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';

/**
 * Use case to handle User Registration (Application Layer)
 */
export class RegisterUseCase {
  constructor(private registerRepository: AuthRepository) {}

  async execute(email: string, password: string, name: string): Promise<AuthUserResponseDto> {
        
    const session = await this.registerRepository.register(email, password, name);
    
    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      role: session.user.role,
      token: session.token,
    };
  }
}
