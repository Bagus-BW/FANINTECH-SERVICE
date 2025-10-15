import { z } from "zod";
import { AppError } from "../../../shared/app.error";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")               
    .regex(emailRegex, "Invalid email address"),
  password: z.string()
    .min(1, "Password is required")
});

export type LoginDto = z.infer<typeof LoginSchema>;

export class LoginEntity {
  private constructor(public readonly props: LoginDto) {}
  static create(data: unknown): LoginEntity {
    const result = LoginSchema.safeParse(data);
    if (!result.success) {
      const message = result.error.issues.map((e) => e.message).join(", ");
      throw AppError.badRequest(`Validation failed: ${message}`);
    }
    return new LoginEntity(result.data);
  }
  get email() { return this.props.email; }
  get password() { return this.props.password; }
}
