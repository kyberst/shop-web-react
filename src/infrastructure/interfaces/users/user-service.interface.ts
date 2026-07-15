import { UserResponseDto } from '@/application/dtos/response/users/user.response.dto';

export interface IUserService {
  findAll(): Promise<UserResponseDto[]>;
  updateRole(userId: string, role: string): Promise<void>;
}
