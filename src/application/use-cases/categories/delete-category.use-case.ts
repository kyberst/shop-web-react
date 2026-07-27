import { CategoryRepository } from '@/domain/repositories/category.repository';
import { EventBus } from '@/shared/core/cqrs/event';
import { CategoryDeletedEvent } from '@/domain/events/category-deleted.event';

export class DeleteCategoryUseCase {
  constructor(
    private categoryRepository: CategoryRepository,
    private eventBus: EventBus
  ) {}

  async execute(id: string): Promise<void> {
    await this.categoryRepository.delete(id);
    this.eventBus.publish(new CategoryDeletedEvent({ id }));
  }
}
