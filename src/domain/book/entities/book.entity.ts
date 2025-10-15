import { z } from "zod";
import { AppError } from "../../../shared/app.error";

const BookSchema = z.object({
  title: z.string().min(1, "Title is required"),
	author: z.string().min(1, "Author is required"),
  description: z.string().min(1, "Description is required"),
  thumbnail: z.string().min(1, "Thumbnail is required"),
  rating: z.number().int().min(0).default(0),
});

export type Book = z.infer<typeof BookSchema>;

export class BookEntity {
  private constructor(public readonly props: Book) {}

  static create(data: unknown): BookEntity {
    const result = BookSchema.safeParse(data);

    if (!result.success) {
      const message = result.error.issues.map((e) => e.message).join(", ");
      throw AppError.badRequest(`Validation failed: ${message}`);
    }

    return new BookEntity(result.data);
  }

  get title() {
    return this.props.title;
  }

  get author() {
    return this.props.author;
  }

  get description() {
    return this.props.description;
  }

  get thumbnail() {
    return this.props.thumbnail;
  }

  get rating() {
    return this.props.rating;
  }
}
