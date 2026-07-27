import { AuthStoreHooks } from '@/shared/interfaces/store/auth-store-hooks.interface';
import { LoginUseCase } from '@/application/use-cases/auth/login.use-case';
import { RegisterUseCase } from '@/application/use-cases/auth/register.use-case';
import { ForgotPasswordUseCase } from '@/application/use-cases/auth/forgot-password.use-case';
import { FindAllUsersUseCase } from '@/application/use-cases/users/find-all-users.use-case';
import { UpdateUserRoleUseCase } from '@/application/use-cases/users/update-user-role.use-case';

export interface AuthDependencies {
  authStore: AuthStoreHooks;
  loginUseCase: LoginUseCase;
  registerUseCase: RegisterUseCase;
  forgotPasswordUseCase: ForgotPasswordUseCase;
  findAllUsersUseCase: FindAllUsersUseCase;
  updateUserRoleUseCase: UpdateUserRoleUseCase;
}
