import { and, eq, ilike, or, sql } from "drizzle-orm";
import { validate as isUuid } from "uuid";
import { db, users } from "../../../infra/db";

import { type User } from "../entities/user.entity";

export class UserRepository {
  async create(data: User & { password: string }) {
    const [user] = await db.insert(users).values(data).returning();
    return user;
  }

  async findById(userId: string) {
    const [user] = await db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      is_active: users.is_active,
      created_at: users.created_at
    }).from(users)
      .where(eq(users.id, userId));
    return user || null;
  }

  async findAll(
    page: number,
    size: number,
    filters?: { 
      is_active?: boolean; 
      keyword?: string; 
    }
  ) {
    const offset = (page - 1) * size;
    const whereClause = () => {
      if (!filters) return undefined;
    
      const conditions = [];
      if (filters.is_active !== undefined) {
        conditions.push(eq(users.is_active, filters.is_active));
      }

      if (filters.keyword) {
        conditions.push(
          or(
            ilike(users.name, `%${filters.keyword}%`),
            ilike(users.email, `%${filters.keyword}%`)
          )
        );
      }
      
      return conditions.length > 0 ? and(...conditions) : undefined;
    };

    const data = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        is_active: users.is_active,
        created_at: users.created_at,
      })
      .from(users)
      .where(whereClause)
      .limit(size)
      .offset(offset);

    const countResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(users)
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

  async findByEmail(email: string) {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async activateUser(id: string) {
    if (!isUuid(id)) return null;

    const [user] = await db.select().from(users).where(eq(users.id, id));
    if (!user) return null;

    const [updatedUser] = await db
      .update(users)
      .set({ is_active: true })
      .where(eq(users.id, id))
      .returning();

    return updatedUser;
  }

  async updatePassword(token: string, hashedPassword: string) {
    if (!isUuid(token)) return null;

    const [user] = await db.select().from(users).where(eq(users.id, token));
    if (!user) return null;

    await db.update(users)
      .set({ password: hashedPassword })
      .where(eq(users.id, user.id));

    return user;
  }
}
