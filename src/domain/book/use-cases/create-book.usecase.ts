import { CreateBookService } from "../services/create-book.service";
import { ApiResponse } from "../../../utils/response";

export class CreateBookUseCase {
  constructor(private createBookService: CreateBookService) {}

  async execute(data: unknown) {
    const result = await this.createBookService.createBook(data);
    return result
  }
}
