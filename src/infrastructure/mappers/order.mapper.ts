import { OrderEntity, OrderItem } from '@/domain/entities/order.entity';
import { OrderResponseDto } from '@/application/dtos/response/orders/order.response.dto';
import { OrderItemResponseDto } from '@/application/dtos/response/orders/order-item.response.dto';

/**
 * Mapper class to transform raw API order DTOs into Domain Entities and vice versa.
 */
export class OrderMapper {
  static toDomain(dto: OrderResponseDto): OrderEntity {
    if (!dto) {
      throw new Error('[OrderMapper] Cannot map undefined or null to OrderEntity.');
    }

    const items: OrderItem[] = (dto.items || []).map(item => ({
      id: item.id,
      name: item.name || '',
      price: item.price || 0,
      quantity: item.quantity || 1,
      imageUrl: item.imageUrl
    }));

    return new OrderEntity(
      dto.id,
      dto.customer || 'Anonymous',
      dto.customerEmail || 'anonymous@example.com',
      dto.date || new Date().toISOString(),
      dto.total || 0,
      dto.status,
      items,
      dto.userId
    );
  }

  static toDomainList(dtos: OrderResponseDto[]): OrderEntity[] {
    if (!dtos || !Array.isArray(dtos)) {
      return [];
    }
    return dtos.map(dto => this.toDomain(dto));
  }

  static toDTO(entity: OrderEntity): OrderResponseDto {
    if (!entity) {
      throw new Error('[OrderMapper] Cannot map undefined or null OrderEntity to DTO.');
    }

    const items: OrderItemResponseDto[] = entity.items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl
    }));

    return {
      id: entity.id,
      customer: entity.customer,
      customerEmail: entity.customerEmail,
      date: entity.date,
      total: entity.total,
      status: entity.status,
      items,
      userId: entity.userId
    };
  }
}
