import { BookRepository } from "../repositories/book.repository";
import { BookEntity } from "../entities/book.entity";
import { AppError } from "../../../shared/app.error";

export class UpdateBookService {
  constructor(private bookRepo: BookRepository = new BookRepository()) {}

  async updateBook(id: string, data: unknown) {
    const bookEntity = BookEntity.create(data);
    const updated = await this.bookRepo.update(id, bookEntity.props);
    if (!updated) throw AppError.notFound("Book not found");
    return updated;
  }
}
