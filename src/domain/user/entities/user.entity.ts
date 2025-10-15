import { z } from "zod";
import { AppError } from "../../../shared/app.error";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const UserSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z
      .string()
      .min(5, "Email is required")               
      .regex(emailRegex, "Invalid email address"),
  password: z.string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters"),
  is_active: z.boolean().default(false),
});

export type User = z.infer<typeof UserSchema>;

export class UserEntity {
  private constructor(public readonly props: User) {}

  static create(data: unknown): UserEntity {
    const result = UserSchema.safeParse(data);

    if (!result.success) {
      const message = result.error.issues.map((e) => e.message).join(", ");
      throw AppError.badRequest(`Validation failed: ${message}`);
    }

    return new UserEntity(result.data);
  }

  get name() {
    return this.props.name;
  }

  get email() {
    return this.props.email;
  }

  get password() {
    return this.props.password;
  }

  get isActive() {
    return this.props.is_active;
  }
}
