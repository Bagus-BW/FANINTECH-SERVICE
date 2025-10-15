import { FindBookByIdService } from "../services/find-book-by-id.service";
import { ApiResponse } from "../../../utils/response";

export class FindBookByIdUseCase {
  constructor(private findBookByIdService: FindBookByIdService) {}

  async execute(id: string) {
    const result = await this.findBookByIdService.findBookById(id);
    return result
  }
}
