import { AuthRepository } from '@/domain/repositories/auth.repository';
import { User } from '@/domain/entities/user.entity';
import { UserRole } from '@/domain/enums/user-role.enum';

/**
 * Use case to handle User Login (Application Layer)
 */
export class LoginUseCase {
  constructor(private loginRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<User> {
        
    const session = await this.loginRepository.login(email, password);
    
    return new User(
      session.user.id,
      session.user.email,
      session.user.name,
      session.user.role as UserRole,
      session.token
    );
  }
}
