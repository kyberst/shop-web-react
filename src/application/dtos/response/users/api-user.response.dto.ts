import { UserRole } from '@/domain/enums/user-role.enum';

/**
 * DTO representing the raw user response structure from the API payload.
 */
export interface ApiUserResponseDto {
  id: string;
  email: string;
  name: string;
  role?: UserRole;
  created_at?: string;
  updated_at?: string;
  is_active?: boolean;
  last_login?: string;
}
