import { BookRepository } from "../repositories/book.repository";
import { BookEntity } from "../entities/book.entity";
import { AppError } from "../../../shared/app.error";

export class CreateBookService {
  constructor(private bookRepo: BookRepository = new BookRepository()) {}

  async createBook(data: unknown) {
    const bookEntity = BookEntity.create(data);
    return await this.bookRepo.create(bookEntity.props);
  }
}
