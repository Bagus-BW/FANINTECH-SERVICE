import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../../shared/app.error";

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return next(AppError.unauthorized("No token provided"));

  const token = authHeader.split(" ")[1];
  if (!token) return next(AppError.unauthorized("Invalid token"));
  
  try {
    const decoded = jwt.verify(token, process.env.APP_SECRET!) as { userId: string; email: string };
    req.user = { id: decoded.userId, email: decoded.email };
    next();
  } catch {
    return next(AppError.unauthorized("Invalid or expired token"));
  }
};
