import { AuthUserResponseDto } from './auth-user.response.dto';

export interface AuthResponseDto {
  token: string;
  user: AuthUserResponseDto;
}
