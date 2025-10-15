import { Router } from "express";
import { LoginUseCase } from "../use-cases/login.usecase";
import { LoginService } from "../services/login.service";
import { LoginEntity } from "../entities/login.entity";
import { UserRepository } from "../../user/repositories/user.repository";
import { ApiResponse } from "../../../utils/response";

const userRepo = new UserRepository();
const loginService = new LoginService(userRepo);
const loginUseCase = new LoginUseCase(loginService);

const router: Router = Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Login a user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: User logged in successfully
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
 *                   properties:
 *                     token:
 *                       type: string
 *                       description: JWT access token
 *       400:
 *         description: Validation error
 *       401:
 *         description: Invalid email or password
 *       500:
 *         description: Internal server error
 */

router.post("/login", async (req, res, next) => {
  try {
    const entity = LoginEntity.create(req.body);
    const result = await loginUseCase.execute(entity.props);
    res.json(ApiResponse.success(result, "Login successful"));
  } catch (err) {
    next(err);
  }
});

export { router as loginRouter };