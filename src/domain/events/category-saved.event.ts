import { IEvent } from '@/core/cqrs/event/event.interface';
import { CategoryEntity } from '@/domain/entities/category.entity';

export class CategorySavedEvent implements IEvent {
  readonly type = 'CATEGORY_SAVED';
  readonly timestamp = Date.now();
  constructor(public readonly payload: CategoryEntity) {}
}
