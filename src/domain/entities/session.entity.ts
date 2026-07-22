import { User } from './user.entity';

export interface Session {
  token: string;
  user: User;
}

export class SessionEntity implements Session {
  public readonly user: User;

  constructor(
    public readonly token: string,
    user: any
  ) {
    this.user = user instanceof User ? user : new User(user.id, user.email, user.name, user.role);
    this.validate();
  }

  validate() {
    if (!this.token || this.token.trim() === '') {
      throw new Error('Token cannot be empty');
    }
  }
}

