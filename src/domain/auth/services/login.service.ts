import { UserRepository } from "../../user/repositories/user.repository";
import { type LoginDto } from "../entities/login.entity";
import { AppError } from "../../../shared/app.error";
import { comparePassword } from "../../../utils/bcrypt";
import jwt from "jsonwebtoken";

export class LoginService {
  constructor(private userRepository: UserRepository) {}

  async login(data: LoginDto) {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) throw AppError.unauthorized("Invalid email or password");
    if (!user.is_active) throw AppError.forbidden("Email not verified");

    const isPasswordValid = await comparePassword(data.password, user.password);
    if (!isPasswordValid) throw AppError.unauthorized("Invalid email or password");

    const token = jwt.sign({ 
      userId: user.id, 
      email: user.email 
    }, 
    process.env.APP_SECRET!, { 
      expiresIn: "1h" 
    });

    return { token };
  }
}
