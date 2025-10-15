import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../../shared/app.error";
import { ApiResponse } from "../../utils/response";

export const errorMiddleware = (
  err: unknown,
  _: Request,
  res: Response,
  __: NextFunction
) => {
  console.log(err)
  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json(ApiResponse.error(err.message, err.errors || [], err.statusCode));
  }

  return res.status(500).json(ApiResponse.error("Something when wrong, please try again!", [], 500));
};
