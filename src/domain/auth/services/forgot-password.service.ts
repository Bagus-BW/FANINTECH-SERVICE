import { UserRepository } from "../../user/repositories/user.repository";
import { AppError } from "../../../shared/app.error";
import { sendResetPasswordEmail } from "../../../utils/mailer";
import { hashPassword } from "../../../utils/bcrypt";

export class ForgotPasswordService {
  constructor(private userRepository: UserRepository) {}

  async requestReset(email: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw AppError.notFound("User not found");

    const token = user.id;

    try {
      await sendResetPasswordEmail(email, token);
    } catch (err) {
      throw AppError.internal("Failed to send reset password email");
    }

    return { message: "Reset password email sent" };
  }

  async resetPassword(token: string, newPassword: string) {
    const hashed = await hashPassword(newPassword);
    const user = await this.userRepository.updatePassword(token, hashed);
    if (!user) throw AppError.badRequest("Invalid or expired token");

    return { message: "Password reset successfully" };
  }
}
