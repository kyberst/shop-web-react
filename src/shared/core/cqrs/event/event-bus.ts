import type { IEvent } from './event.interface';

type EventHandler<T extends IEvent = any> = (event: T) => void;

export class EventBus {
  private handlers: Map<string, EventHandler[]> = new Map();

  publish(event: IEvent): void {
    const handlers = this.handlers.get(event.type) || [];
    handlers.forEach((handler) => handler(event));
  }

  subscribe<T extends IEvent>(type: string, handler: EventHandler<T>): () => void {
    const handlers = this.handlers.get(type) || [];
    this.handlers.set(type, [...handlers, handler]);

    return () => {
      const currentHandlers = this.handlers.get(type) || [];
      this.handlers.set(
        type,
        currentHandlers.filter((h) => h !== handler)
      );
    };
  }
}

export const eventBus = new EventBus();
