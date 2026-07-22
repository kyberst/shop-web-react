import { Session, SessionEntity } from '@/domain/entities/session.entity';
import { UserEntity } from '@/domain/entities/user.entity';
import { UserRole } from '@/domain/enums/user-role.enum';

export interface ApiAuthUser {
  id: string;
  email: string;
  name?: string;
  role: string;
  token?: string;
}

export class AuthMapper {
  static toDomain(apiData: ApiAuthUser, token: string): Session {
    return new SessionEntity(
      token,
      new UserEntity(
        apiData.id,
        apiData.email,
        apiData.name || '',
        apiData.role as UserRole
      )
    );
  }
}
