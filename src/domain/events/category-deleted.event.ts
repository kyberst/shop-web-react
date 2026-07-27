import type { IEvent } from '@/shared/core/cqrs/event';

export class CategoryDeletedEvent implements IEvent {
  readonly type = 'CATEGORY_DELETED';
  readonly timestamp = Date.now();
  constructor(public readonly payload: { id: string }) {}
}
