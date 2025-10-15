import { and, eq, ilike, or, sql } from "drizzle-orm";
import { db, books } from "../../../infra/db";

export class BookRepository {
  async findAll(
    page: number,
    size: number,
    filters?: { 
      keyword?: string; 
      rating?: number;
      date?: Date;
    }
  ) {
    const offset = (page - 1) * size;
    const whereClause = () => {
      if (!filters) return undefined;
    
      const conditions = [];
      if (filters.keyword) {
        conditions.push(
          or(
            ilike(books.title, `%${filters.keyword}%`),
            ilike(books.author, `%${filters.keyword}%`)
          )
        );
      }

      if (filters.rating !== undefined) {
        conditions.push(eq(books.rating, filters.rating));
      }

      if (filters.date) {
        conditions.push(eq(sql`DATE(${books.created_at})`, sql`DATE(${filters.date.toISOString()})`));
      }
      
      return conditions.length > 0 ? and(...conditions) : undefined;
    };

    const data = await db
      .select()
      .from(books)
      .where(whereClause)
      .limit(size)
      .offset(offset);

    const countResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(books)
      .where(whereClause);

    const total = countResult[0]?.count || 0;

    return {
      data,
      metadata: {
        page,
        size,
        total,
        totalPages: Math.ceil(total / size),
      },
    };
  }

  async findById(id: string) {
    const [book] = await db.select().from(books).where(eq(books.id, id));
    return book || null;
  }

  async create(data: any) {
    const [book] = await db.insert(books).values(data).returning();
    return book || null; 
  }

  async update(id: string, data: any) {
    const [updated] = await db.update(books).set(data).where(eq(books.id, id)).returning();
    return updated || null;
  }

  async delete(id: string) {
    const [deleted] = await db.delete(books).where(eq(books.id, id)).returning();
    return deleted || null;
  }
}