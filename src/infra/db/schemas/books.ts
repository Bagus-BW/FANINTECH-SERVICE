import { pgTable, uuid, varchar, text, integer, timestamp } from "drizzle-orm/pg-core";

export const books = pgTable("books", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  author: varchar("author", { length: 255 }).notNull(),
  description: text("description").notNull(),
  thumbnail: varchar("thumbnail", { length: 500 }).notNull(),
  rating: integer("rating").notNull().default(0),
  created_at: timestamp("created_at").defaultNow(),
});
