import { UserRepository } from '@/domain/repositories/user.repository';
import { UserEntity } from '@/domain/entities/user.entity';
import { findAllUsers } from '@/infrastructure/methods/users/find-all';
import { updateUserRole } from '@/infrastructure/methods/users/update-role';
import { UserMapper } from '@/infrastructure/mappers/user.mapper';

export class ApiUserRepository implements UserRepository {
  async findAll(): Promise<UserEntity[]> {
    const dtos = await findAllUsers();
    return UserMapper.toDomainList(dtos);
  }

  async updateRole(userId: string, role: string): Promise<void> {
    await updateUserRole(userId, role);
  }
}

