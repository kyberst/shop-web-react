import { ICommandHandler } from '@/shared/cqrs/command-bus';
import { UpdatePermissionsCommand } from '@/application/use-cases/permissions/update-permissions.command';
import { PermissionRepository } from '@/domain/repositories/permission.repository';

export class UpdatePermissionsHandler implements ICommandHandler<UpdatePermissionsCommand, void> {
  constructor(private permissionRepository: PermissionRepository) {}

  async execute(command: UpdatePermissionsCommand): Promise<void> {
    return this.permissionRepository.update(command.role, command.permissions);
  }
}
