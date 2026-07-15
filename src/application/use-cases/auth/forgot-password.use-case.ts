import { AuthRepository } from '@/domain/repositories/auth.repository';

export class ForgotPasswordUseCase {
  constructor(private forgotPasswordRepository: AuthRepository) {}

  async execute(email: string, newPassword?: string): Promise<void> {
    await this.forgotPasswordRepository.forgotPassword(email, newPassword);
  }
}
