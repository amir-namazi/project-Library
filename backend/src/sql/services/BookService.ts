import { BookRepository } from "../repositories/BookRepository";

export class BookService {
  static async createBook(data: any) {
    return await BookRepository.create(data);
  }

  static async getBooks() {
    return await BookRepository.findAll();
  }
}
