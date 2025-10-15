import { Router } from "express";
import { ApiResponse } from "../../../utils/response";
import { AppError } from "../../../shared/app.error";
import { authenticate } from "../../../infra/middleware/auth.middleware";
import { UserByJwtService } from "../services/user-by-jwt.service";
import { UserByJwtUseCase } from "../use-cases/user-by-jwt.usecase";

const router: Router = Router();
const userByJwtService = new UserByJwtService();
const userByJwtUseCase = new UserByJwtUseCase(userByJwtService);

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Get current logged-in user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user fetched successfully
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 *       404:
 *         description: User not found
 */

router.get("/me", authenticate, async (req, res, next) => {
  try {
    if (!req.user) return next(AppError.unauthorized("User not authenticated"));

    const user = await userByJwtUseCase.execute(req.user.id);
    res.json(ApiResponse.success(user, "User fetched successfully"));
  } catch (err) {
    next(err);
  }
});

export { router as userByJwtRouter };
