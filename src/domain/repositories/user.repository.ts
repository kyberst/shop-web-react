import { UserEntity } from '@/domain/entities/user.entity';

export abstract class UserRepository {
  abstract findAll(): Promise<UserEntity[]>;
  abstract findById(userId: string): Promise<UserEntity>;
  abstract updateRole(userId: string, role: string): Promise<void>;
}

