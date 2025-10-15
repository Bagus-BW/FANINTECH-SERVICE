import { DeleteBookService } from "../services/delete-book.service";
import { ApiResponse } from "../../../utils/response";

export class DeleteBookUseCase {
  constructor(private deleteBookService: DeleteBookService) {}

  async execute(id: string) {
    const result = await this.deleteBookService.deleteBook(id);
    return result
  }
}
