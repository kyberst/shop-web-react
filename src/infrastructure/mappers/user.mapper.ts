import { User, UserEntity } from '@/domain/entities/user.entity';
import { ApiUserResponseDto } from '@/application/dtos/response/users/api-user.response.dto';

/**
 * Pure Mapper class to transform raw API User DTOs into Domain Entities and vice versa.
 * This decouples the network-facing infrastructure contracts from clean business rules,
 * preventing external API changes (like key naming or database schemas) from breaking
 * the core frontend logic or visual components.
 */
export class UserMapper {
  /**
   * Transforms a raw API user response DTO into a clean frontend Domain Entity.
   * Handles format transformation, default fallbacks, and filters out network metadata.
   */
  static toDomain(dto: ApiUserResponseDto): UserEntity {
    if (!dto) {
      throw new Error('[UserMapper] Cannot map undefined or null API response to Domain User.');
    }

    return new UserEntity(
      dto.id,
      dto.email || '',
      dto.name || 'Anonymous User',
      dto.role
    );
  }

  /**
   * Transforms a list of raw API user response DTOs into a list of Domain Entities.
   */
  static toDomainList(dtos: ApiUserResponseDto[]): UserEntity[] {
    if (!dtos || !Array.isArray(dtos)) {
      return [];
    }
    return dtos.map(dto => this.toDomain(dto));
  }


  /**
   * Transforms a Domain Entity back into a raw API payload structure.
   * Useful when sending update payloads or when synchronizing local states with the API.
   */
  static toDTO(entity: User): ApiUserResponseDto {
    if (!entity) {
      throw new Error('[UserMapper] Cannot map undefined or null Domain User to API DTO.');
    }

    return {
      id: entity.id,
      email: entity.email,
      name: entity.name || 'Anonymous User',
      role: (entity.role as any) || 'user',
    };
  }
}
