export class AppError extends Error {
  public readonly errors: { field: string; message: string }[] | undefined;

  constructor(
    public message: string,
    public statusCode: number = 400,
    errors?: { field: string; message: string }[]
  ) {
    super(message);
    this.errors = errors;
  }

  static badRequest(msg: string, errors?: { field: string; message: string }[]) {
    return new AppError(msg, 400, errors);
  }

  static unauthorized(msg: string) {
    return new AppError(msg, 401);
  }

  static forbidden(msg: string) {
    return new AppError(msg, 403);
  }

  static notFound(msg: string) {
    return new AppError(msg, 404);
  }

  static internal(msg: string) {
    return new AppError(msg, 500);
  }
}
