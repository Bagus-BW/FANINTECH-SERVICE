import { BookRepository } from "../repositories/book.repository";
import { AppError } from "../../../shared/app.error";

export class DeleteBookService {
  constructor(private bookRepo: BookRepository = new BookRepository()) {}

  async deleteBook(id: string) {
    const deleted = await this.bookRepo.delete(id);
    if (!deleted) throw AppError.notFound("Book not found");
    return deleted;
  }
}
