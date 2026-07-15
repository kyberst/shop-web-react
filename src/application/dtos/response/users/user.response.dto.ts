export interface UserResponseDto {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'sales' | 'user';
  createdAt?: string;
  updatedAt?: string;
}
