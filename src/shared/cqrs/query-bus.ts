export interface IQuery {
  readonly type: string;
}

export interface IQueryHandler<T extends IQuery, R = any> {
  execute(query: T): Promise<R>;
}

export class QueryBus {
  private handlers = new Map<string, IQueryHandler<any, any>>();

  register(queryType: string, handler: IQueryHandler<any, any>) {
    this.handlers.set(queryType, handler);
  }

  async execute<T extends IQuery, R>(query: T): Promise<R> {
    const handler = this.handlers.get(query.constructor.name);
    if (!handler) {
      throw new Error(`No handler found for query ${query.constructor.name}`);
    }
    return handler.execute(query);
  }
}

export const queryBus = new QueryBus();
