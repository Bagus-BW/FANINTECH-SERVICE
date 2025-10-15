import { Router } from "express";
import { UserRepository } from "../../user/repositories/user.repository";
import { ForgotPasswordService } from "../services/forgot-password.service";
import { ForgotPasswordUseCase } from "../use-cases/forgot-password.usecase";
import { ForgotPasswordSchema, ResetPasswordSchema } from "../entities/forgot-password.entity";
import { ApiResponse } from "../../../utils/response";

const router: Router = Router();

const userRepo = new UserRepository();
const forgotPassowordService = new ForgotPasswordService(userRepo);
const forgotPassworduseCase = new ForgotPasswordUseCase(forgotPassowordService);

/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Request password reset
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Email sent
 *       404:
 *         description: User not found
 */

router.post("/forgot-password", async (req, res, next) => {
  try {
    const dto = ForgotPasswordSchema.parse(req.body);
    const result = await forgotPassworduseCase.requestReset(dto.email);
    res.json(ApiResponse.success(result, result.message));
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Reset password with token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *               - newPassword
 *             properties:
 *               token:
 *                 type: string
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: Password reset successfully
 *       400:
 *         description: Invalid or expired token
 */
router.post("/reset-password", async (req, res, next) => {
  try {
    const dto = ResetPasswordSchema.parse(req.body);
    const result = await forgotPassworduseCase.resetPassword(dto.token, dto.newPassword);
    res.json(ApiResponse.success(result, result.message));
  } catch (err) {
    next(err);
  }
});

export { router as forgotPasswordRouter };