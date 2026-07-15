import { Session, SessionEntity } from '@/domain/entities/session.entity';
import { AuthUserResponseDto } from '@/application/dtos/response/auth/auth-user.response.dto';
import { UserEntity } from '@/domain/entities/user.entity';

export class AuthMapper {
  static toDomain(dto: AuthUserResponseDto): Session {
    return new SessionEntity(
      dto.token || '',
      new UserEntity(
        dto.id,
        dto.email,
        dto.name || '',
        dto.role as any
      )
    );
  }
}
