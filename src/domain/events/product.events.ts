import type { IEvent } from '@/shared/core/cqrs/event';
import { ProductEntity } from '@/domain/entities/product.entity';

export class ProductSavedEvent implements IEvent {
  readonly type = 'PRODUCT_SAVED';
  readonly timestamp = Date.now();
  constructor(public readonly payload: ProductEntity) {}
}

export class ProductDeletedEvent implements IEvent {
  readonly type = 'PRODUCT_DELETED';
  readonly timestamp = Date.now();
  constructor(public readonly payload: { id: string }) {}
}
