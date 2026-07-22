import { AuthRepository } from '@/domain/repositories/auth.repository';
import { User } from '@/domain/entities/user.entity';
import { UserRole } from '@/domain/enums/user-role.enum';

/**
 * Use case to handle User Registration (Application Layer)
 */
export class RegisterUseCase {
  constructor(private registerRepository: AuthRepository) {}

  async execute(email: string, password: string, name: string): Promise<User> {
        
    const session = await this.registerRepository.register(email, password, name);
    
    return new User(
      session.user.id,
      session.user.email,
      session.user.name,
      session.user.role as UserRole,
      session.token
    );
  }
}
