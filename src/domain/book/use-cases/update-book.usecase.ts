import { UpdateBookService } from "../services/update-book.service";
import { ApiResponse } from "../../../utils/response";

export class UpdateBookUseCase {
  constructor(private updateBookService: UpdateBookService) {}

  async execute(id: string, data: unknown) {
    const result = await this.updateBookService.updateBook(id, data);
    return result
  }
}
