import { ICommand } from '@/shared/cqrs/command-bus';
import { RolePermission } from '@/domain/entities/role-permission.entity';

export class UpdatePermissionsCommand implements ICommand {
  readonly type = 'UpdatePermissionsCommand';
  constructor(
    public readonly role: string,
    public readonly permissions: Partial<RolePermission>[]
  ) {}
}
