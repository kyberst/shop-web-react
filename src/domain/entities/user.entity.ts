import { UserRole } from '../enums/user-role.enum';

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name?: string,
    public readonly role: UserRole = UserRole.USER,
    public readonly token?: string
  ) {
    this.validate();
  }

  validate() {
    if (!this.email || !this.email.includes('@')) {
      throw new Error('Invalid email format');
    }
  }

  isAdmin(): boolean {
    return this.role === UserRole.ADMIN;
  }

  isSales(): boolean {
    return this.role === UserRole.SALES;
  }

  isRegularUser(): boolean {
    return this.role === UserRole.USER;
  }
}

export { User as UserEntity };
