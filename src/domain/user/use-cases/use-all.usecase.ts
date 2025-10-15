import { UserAllService } from "../services/user-all.service";

export class GetAllUserUseCase {
  constructor(private userAllService: UserAllService) {}

  async execute(
    page = 1, 
    size = 10,
    filters?: { is_active?: boolean; keyword?: string }
  ) {
    const { data, metadata } = await this.userAllService.getAllUser(page, size, filters);
    return {
      data,
      pagination: {
        page,
        size,
        total_pages: Math.ceil(metadata.total / size) || 1,
        total_items: metadata.total,
      },
    };
  }
}
