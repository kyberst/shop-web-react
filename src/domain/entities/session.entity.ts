import { User, UserEntity } from './user.entity';

export interface Session {
  token: string;
  user: User;
}

export class SessionEntity implements Session {
  public readonly user: UserEntity;

  constructor(
    public readonly token: string,
    user: User
  ) {
    this.user = user instanceof UserEntity ? user : new UserEntity(user.id, user.email, user.name, user.role);
    this.validate();
  }

  validate() {
    if (!this.token || this.token.trim() === '') {
      throw new Error('Token cannot be empty');
    }
  }
}

