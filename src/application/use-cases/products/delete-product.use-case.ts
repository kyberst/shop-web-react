import { ProductRepository } from '@/domain/repositories/product.repository';
import { EventBus } from '@/core/cqrs/event/event-bus';
import { ProductDeletedEvent } from '@/domain/events/product.events';

export class DeleteProductUseCase {
  constructor(
    private productRepository: ProductRepository,
    private eventBus: EventBus
  ) {}

  async execute(id: string): Promise<void> {
    await this.productRepository.delete(id);
    this.eventBus.publish(new ProductDeletedEvent({ id }));
  }
}
