import { UserEntity } from '@/domain/entities/user.entity';
import { UserRole } from '@/domain/enums/user-role.enum';

export interface ApiUserDto {
  id: string;
  email?: string;
  name?: string;
  role: string;
}

/**
 * Pure Mapper class to transform raw API User DTOs into Domain Entities.
 * This decouples the network-facing infrastructure contracts from clean business rules,
 * preventing external API changes (like key naming or database schemas) from breaking
 * the core frontend logic or visual components.
 */
export class UserMapper {
  /**
   * Transforms a raw API user response DTO into a clean frontend Domain Entity.
   * Handles format transformation, default fallbacks, and filters out network metadata.
   */
  static toDomain(dto: ApiUserDto): UserEntity {
    if (!dto) {
      throw new Error('[UserMapper] Cannot map undefined or null API response to Domain User.');
    }

    return new UserEntity(
      dto.id,
      dto.email || '',
      dto.name || 'Anonymous User',
      dto.role as UserRole
    );
  }

  /**
   * Transforms a list of raw API user response DTOs into a list of Domain Entities.
   */
  static toDomainList(dtos: ApiUserDto[]): UserEntity[] {
    if (!dtos || !Array.isArray(dtos)) {
      return [];
    }
    return dtos.map(dto => this.toDomain(dto));
  }
}
