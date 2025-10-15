import { UserRepository } from "../repositories/user.repository";

export class UserByJwtService {
  constructor(private userRepository: UserRepository = new UserRepository()) {}

  async getUserByJwt(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) return null;

    return user;
  }
}
