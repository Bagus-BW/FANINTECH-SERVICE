import { z } from "zod";
import { AppError } from "../../../shared/app.error";

const VerifySchema = z.object({
  token: z.string().min(1, "Token is required"),
});

export type VerifyDto = z.infer<typeof VerifySchema>;

export class VerifyEntity {
  private constructor(public readonly props: VerifyDto) {}

  static create(data: unknown): VerifyEntity {
    const result = VerifySchema.safeParse(data);

    if (!result.success) {
      const message = result.error.issues.map((e) => e.message).join(", ");
      throw AppError.badRequest(`Validation failed: ${message}`);
    }

    return new VerifyEntity(result.data);
  }

  get token() {
    return this.props.token;
  }
}
