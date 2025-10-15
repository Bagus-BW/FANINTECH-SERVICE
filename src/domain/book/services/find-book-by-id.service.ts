import { BookRepository } from "../repositories/book.repository";
import { AppError } from "../../../shared/app.error";

export class FindBookByIdService {
  constructor(private bookRepo: BookRepository = new BookRepository()) {}

  async findBookById(id: string) {
    const book = await this.bookRepo.findById(id);
    if (!book) throw AppError.notFound("Book not found");
    return book;
  }
}
