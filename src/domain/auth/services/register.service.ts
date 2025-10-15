import { UserRepository } from "../../user/repositories/user.repository";
import { type RegisterDto } from "../entities/register.entity";
import { AppError } from "../../../shared/app.error";
import { hashPassword } from "../../../utils/bcrypt";
import { sendVerificationEmail } from "../../../utils/mailer";

export class RegisterService {
  constructor(private userRepository: UserRepository) {}

  async register(data: RegisterDto) {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw AppError.badRequest("Email already exists", [
        { field: "email", message: "Email is already registered" },
      ]);
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
      is_active: false,
    });

    if (!user) {
      throw AppError.internal("Failed to create user");
    }

    await sendVerificationEmail(user.email, user.id);

    return { 
      userId: user.id 
    };
  }
}
