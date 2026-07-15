export interface ICommand {
  readonly type: string;
}

export interface ICommandHandler<T extends ICommand, R = void> {
  execute(command: T): Promise<R>;
}

export class CommandBus {
  private handlers = new Map<string, ICommandHandler<any, any>>();

  register(commandType: string, handler: ICommandHandler<any, any>) {
    this.handlers.set(commandType, handler);
  }

  async execute<T extends ICommand, R>(command: T): Promise<R> {
    const handler = this.handlers.get(command.constructor.name);
    if (!handler) {
      throw new Error(`No handler found for command ${command.constructor.name}`);
    }
    return handler.execute(command);
  }
}

export const commandBus = new CommandBus();
