import { UserRole } from '@/domain/enums/user-role.enum';

export interface UserResponseDto {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}
