import { CartItemEntity } from '@/domain/entities/cart-item.entity';
import { CartItem } from '@/infrastructure/interfaces/cart/cart-item.interface';

/**
 * Mapper class to transform raw UI CartItems into rich Domain Entities and vice versa.
 */
export class CartItemMapper {
  static toDomain(item: CartItem): CartItemEntity {
    if (!item) {
      throw new Error('[CartItemMapper] Cannot map undefined or null to CartItemEntity.');
    }

    return new CartItemEntity(
      item.id,
      item.name || '',
      item.description || '',
      item.price || 0,
      item.imageUrl || '',
      item.category || '',
      item.moq ?? 1,
      item.quantity || 1
    );
  }

  static toDomainList(items: CartItem[]): CartItemEntity[] {
    if (!items || !Array.isArray(items)) {
      return [];
    }
    return items.map(item => this.toDomain(item));
  }

  static toDTO(entity: CartItemEntity): CartItem {
    if (!entity) {
      throw new Error('[CartItemMapper] Cannot map undefined or null CartItemEntity to CartItem.');
    }

    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      price: entity.price,
      category: entity.category,
      imageUrl: entity.imageUrl,
      moq: entity.moq,
      quantity: entity.quantity
    };
  }
}
