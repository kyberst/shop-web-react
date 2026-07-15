import { IQueryHandler } from '@/shared/cqrs/query-bus';
import { FindAllUsersQuery } from '@/application/use-cases/users/find-all-users.query';
import { UserRepository } from '@/domain/repositories/user.repository';
import { UserEntity } from '@/domain/entities/user.entity';

export class FindAllUsersHandler implements IQueryHandler<FindAllUsersQuery, UserEntity[]> {
  constructor(private userRepository: UserRepository) {}

  async execute(query: FindAllUsersQuery): Promise<UserEntity[]> {
    return this.userRepository.findAll();
  }
}

