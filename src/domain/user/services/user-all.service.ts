import { UserRepository } from "../repositories/user.repository";
export class UserAllService {
  constructor(private userRepository: UserRepository = new UserRepository()) {}

  async getAllUser(
    page: number = 1, 
    size: number = 10,
    filters?: { is_active?: boolean; keyword?: string }
  ) {
    const data = await this.userRepository.findAll(page, size, filters);
    return data;
  }
}
