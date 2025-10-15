import { UserRepository } from "../../user/repositories/user.repository";
import { AppError } from "../../../shared/app.error";

export class VerifyService {
  constructor(private userRepository: UserRepository) {}

  async verifyEmail(token: string) {
    if (!token) {
      throw AppError.badRequest("Token is required");
    }

    const user = await this.userRepository.activateUser(token);
    if (!user) {
      throw AppError.badRequest("Invalid or expired token");
    }

    return { 
      userId: user.id 
    };
  }
}
