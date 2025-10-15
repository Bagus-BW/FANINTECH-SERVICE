import { Router } from "express";
import { VerifyUseCase } from "../use-cases/verify.usecase";
import { VerifyService } from "../services/verify.service";
import { VerifyEntity } from "../entities/verify.entity";
import { UserRepository } from "../../user/repositories/user.repository";
import { ApiResponse } from "../../../utils/response";

const userRepo = new UserRepository();
const verifyService = new VerifyService(userRepo);
const verifyUseCase = new VerifyUseCase(verifyService);

const router: Router = Router();

/**
 * @swagger
 * /auth/verify:
 *   get:
 *     tags:
 *       - Authentication
 *     summary: Verify a user's email
 *     parameters:
 *       - in: query
 *         name: token
 *         schema:
 *           type: string
 *         required: true
 *         description: Verification token sent via email
 *     responses:
 *       200:
 *         description: Email verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 code:
 *                   type: integer
 *                 status:
 *                   type: string
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   nullable: true
 *       400:
 *         description: Validation error or missing token
 *       404:
 *         description: Invalid or expired token
 *       500:
 *         description: Internal server error
 */

router.get("/verify", async (req, res, next) => {
  try {
    const entity = VerifyEntity.create({ token: req.query.token });
    const result = await verifyUseCase.execute(entity.token);
    res.json(ApiResponse.success(result, "Email verified successfully"));
  } catch (err) {
    next(err);
  }
});

export { router as verifyRouter };
