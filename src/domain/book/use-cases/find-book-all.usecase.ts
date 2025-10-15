import { FindBookAllService } from "../services/find-book-all.service";
import { ApiResponse } from "../../../utils/response";

export class FinBookAllUseCase {
  constructor(private findBookAllService: FindBookAllService) {}

  async execute(
    page = 1, 
    size = 10,
    filters: { 
      keyword: string,
      rating: number,
      date: Date, 
    }
) {
    const { data, metadata } = await this.findBookAllService.findBookAll(page, size, filters);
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
