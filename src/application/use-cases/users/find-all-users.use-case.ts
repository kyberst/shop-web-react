import { UserRepository } from '@/domain/repositories/user.repository';
import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';

export class FindAllUsersUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.findAll();
    return users.map(user => ({
      id: user.id,
      email: user.email,
      name: user.name || '',
      role: user.role,
    }));
  }
}
