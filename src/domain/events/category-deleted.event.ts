import { IEvent } from '@/core/cqrs/event/event.interface';

export class CategoryDeletedEvent implements IEvent {
  readonly type = 'CATEGORY_DELETED';
  readonly timestamp = Date.now();
  constructor(public readonly payload: { id: string }) {}
}
