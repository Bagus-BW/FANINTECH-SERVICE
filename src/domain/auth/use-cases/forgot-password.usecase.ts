import { ForgotPasswordService } from "../services/forgot-password.service";

export class ForgotPasswordUseCase {
  constructor(private service: ForgotPasswordService) {}

  async requestReset(email: string) {
    return this.service.requestReset(email);
  }

  async resetPassword(token: string, newPassword: string) {
    return this.service.resetPassword(token, newPassword);
  }
}