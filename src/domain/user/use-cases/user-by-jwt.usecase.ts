import { UserByJwtService } from "../services/user-by-jwt.service";
import { AppError } from "../../../shared/app.error";

export class UserByJwtUseCase {
  constructor(private userByJwtService: UserByJwtService) {}

  async execute(userId: string) {
    if (!userId) throw AppError.unauthorized("User ID is required");

    const user = await this.userByJwtService.getUserByJwt(userId);
    if (!user) throw AppError.notFound("User not found");

    return user;
  }
}
