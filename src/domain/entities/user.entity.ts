export interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
}

export class UserEntity implements User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name?: string,
    public readonly role?: string
  ) {
    this.validate();
  }

  validate() {
    if (!this.email || !this.email.includes('@')) {
      throw new Error('Invalid email format');
    }
  }

  isAdmin(): boolean {
    return this.role === 'admin';
  }

  isSales(): boolean {
    return this.role === 'sales';
  }

  isRegularUser(): boolean {
    return this.role === 'user' || !this.role;
  }
}

