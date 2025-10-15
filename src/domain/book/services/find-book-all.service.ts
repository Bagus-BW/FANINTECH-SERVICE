import { BookRepository } from "../repositories/book.repository";

export class FindBookAllService {
  constructor(private bookRepo: BookRepository = new BookRepository()) {}

  async findBookAll(
    page = 1, 
    size = 10,
    filters: { 
      keyword: string,
      rating: number,
      date: Date 
    }
  ) {
    const data = await this.bookRepo.findAll(page, size, filters);
    return data
  }
}
