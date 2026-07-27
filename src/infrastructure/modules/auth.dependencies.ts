import { AuthDependencies } from '@/shared/interfaces/dependencies/auth-dependencies.interface';
import { authStoreHooks } from '@/infrastructure/store/auth.store';
import { ApiAuthRepository } from '@/infrastructure/repositories/api-auth.repository';
import { ApiUserRepository } from '@/infrastructure/repositories/api-user.repository';
import { apiClient } from '@/shared/http/api-client';
import { LoginUseCase } from '@/application/use-cases/auth/login.use-case';
import { RegisterUseCase } from '@/application/use-cases/auth/register.use-case';
import { ForgotPasswordUseCase } from '@/application/use-cases/auth/forgot-password.use-case';
import { FindAllUsersUseCase } from '@/application/use-cases/users/find-all-users.use-case';
import { UpdateUserRoleUseCase } from '@/application/use-cases/users/update-user-role.use-case';

let authRepoInstance: ApiAuthRepository | null = null;
let userRepoInstance: ApiUserRepository | null = null;

const getAuthRepo = () => {
  if (!authRepoInstance) authRepoInstance = new ApiAuthRepository(apiClient);
  return authRepoInstance;
};

const getUserRepo = () => {
  if (!userRepoInstance) userRepoInstance = new ApiUserRepository(apiClient);
  return userRepoInstance;
};

let loginUseCaseInstance: LoginUseCase | null = null;
let registerUseCaseInstance: RegisterUseCase | null = null;
let forgotPasswordUseCaseInstance: ForgotPasswordUseCase | null = null;
let findAllUsersUseCaseInstance: FindAllUsersUseCase | null = null;
let updateUserRoleUseCaseInstance: UpdateUserRoleUseCase | null = null;

export const authDependencies: AuthDependencies = {
  authStore: authStoreHooks,
  get loginUseCase() {
    if (!loginUseCaseInstance) loginUseCaseInstance = new LoginUseCase(getAuthRepo());
    return loginUseCaseInstance;
  },
  get registerUseCase() {
    if (!registerUseCaseInstance) registerUseCaseInstance = new RegisterUseCase(getAuthRepo());
    return registerUseCaseInstance;
  },
  get forgotPasswordUseCase() {
    if (!forgotPasswordUseCaseInstance) forgotPasswordUseCaseInstance = new ForgotPasswordUseCase(getAuthRepo());
    return forgotPasswordUseCaseInstance;
  },
  get findAllUsersUseCase() {
    if (!findAllUsersUseCaseInstance) findAllUsersUseCaseInstance = new FindAllUsersUseCase(getUserRepo());
    return findAllUsersUseCaseInstance;
  },
  get updateUserRoleUseCase() {
    if (!updateUserRoleUseCaseInstance) updateUserRoleUseCaseInstance = new UpdateUserRoleUseCase(getUserRepo());
    return updateUserRoleUseCaseInstance;
  },
};
