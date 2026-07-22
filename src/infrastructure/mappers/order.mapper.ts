import { OrderEntity } from '@/domain/entities/order.entity';
import { OrderItem } from '@/domain/entities/order-item.entity';

export interface ApiOrderItemDto {
  id: string;
  name?: string;
  price?: number;
  quantity?: number;
  imageUrl?: string;
}

export interface ApiOrderDto {
  id: string;
  customer?: string;
  customerEmail?: string;
  date?: string;
  total?: number;
  status: any;
  items?: ApiOrderItemDto[];
  userId?: string;
}

/**
 * Mapper class to transform raw API order DTOs into Domain Entities.
 */
export class OrderMapper {
  static toDomain(dto: ApiOrderDto): OrderEntity {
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

  static toDomainList(dtos: ApiOrderDto[]): OrderEntity[] {
    if (!dtos || !Array.isArray(dtos)) {
      return [];
    }
    return dtos.map(dto => this.toDomain(dto));
  }
}
