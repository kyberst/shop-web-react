import { ICommandHandler } from '@/shared/cqrs/command-bus';
import { UpdateUserRoleCommand } from '@/application/use-cases/users/update-user-role.command';
import { UserRepository } from '@/domain/repositories/user.repository';

export class UpdateUserRoleHandler implements ICommandHandler<UpdateUserRoleCommand, void> {
  constructor(private userRepository: UserRepository) {}

  async execute(command: UpdateUserRoleCommand): Promise<void> {
    return this.userRepository.updateRole(command.userId, command.role);
  }
}
