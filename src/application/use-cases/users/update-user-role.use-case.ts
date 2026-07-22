import { UserRepository } from '@/domain/repositories/user.repository';
import { UserEntity } from '@/domain/entities/user.entity';
import { UserRole } from '@/domain/enums/user-role.enum';

export class UpdateUserRoleUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(userId: string, role: UserRole): Promise<void> {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new Error('User not found');
    
    // Create new entity with updated role to validate
    const updatedUser = new UserEntity(
      user.id,
      user.email,
      user.name,
      role
    );

    return await this.userRepository.updateRole(updatedUser.id, updatedUser.role!);
  }
}
