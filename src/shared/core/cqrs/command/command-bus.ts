import type { ICommand } from './command.interface';

export interface ICommandHandler<T extends ICommand = any, R = any> {
  execute(command: T): Promise<R>;
}

export class CommandBus {
  private handlers: Map<string, ICommandHandler> = new Map();

  register(type: string, handler: ICommandHandler): void {
    this.handlers.set(type, handler);
  }

  async execute<T extends ICommand, R>(command: T): Promise<R> {
    const handler = this.handlers.get(command.type);
    if (!handler) {
      throw new Error(`No handler registered for command : ${command.type}`);
    }
    return handler.execute(command);
  }
}

export const commandBus = new CommandBus();
