import { ICommand } from '@/shared/cqrs/command-bus';

export class UpdateUserRoleCommand implements ICommand {
  readonly type = 'UpdateUserRoleCommand';
  constructor(public readonly userId: string, public readonly role: string) {}
}
