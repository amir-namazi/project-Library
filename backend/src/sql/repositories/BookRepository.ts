import { prisma } from "../prisma/client";

export class BookRepository {
  static async create(data: any) {
    return prisma.book.create({ data });
  }

  static async findAll() {
    return prisma.book.findMany();
  }
}
