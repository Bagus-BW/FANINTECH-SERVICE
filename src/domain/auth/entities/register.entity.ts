import { z } from "zod";
import { AppError } from "../../../shared/app.error";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RegisterSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z
    .string()
    .min(1, "Email is required")               
    .regex(emailRegex, "Invalid email address"),
  password: z.string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters")
});

export type RegisterDto = z.infer<typeof RegisterSchema>;

export class RegisterEntity {
  private constructor(public readonly props: RegisterDto) {}

  static create(data: unknown): RegisterEntity {
    const result = RegisterSchema.safeParse(data);

    if (!result.success) {
      const errors = result.error.issues.map(e => ({
        field: e.path.join("."),
        message: e.message,
      }));
      throw new AppError("Validation failed", 400, errors);
    }

    return new RegisterEntity(result.data);
  }

  get name() { return this.props.name; }
  get email() { return this.props.email; }
  get password() { return this.props.password; }
}
