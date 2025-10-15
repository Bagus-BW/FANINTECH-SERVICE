import { Router } from "express";
import { RegisterUseCase } from "../use-cases/register.usecase";
import { RegisterService } from "../services/register.service";
import { RegisterEntity } from "../entities/register.entity";
import { UserRepository } from "../../user/repositories/user.repository";
import { ApiResponse } from "../../../utils/response";

const userRepo = new UserRepository();
const registerService = new RegisterService(userRepo);
const registerUseCase = new RegisterUseCase(registerService);

const router: Router = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - name
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 8
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email already exists
 *       500:
 *         description: Internal server error
 */

router.post("/register", async (req, res, next) => {
  try {
    const entity = RegisterEntity.create(req.body);
    const result = await registerUseCase.execute(entity.props);
    res.status(201).json(ApiResponse.success(result, "Registration successful, check your email to verify", 201));
  } catch (err) {
    next(err);
  }
});

export { router as registerRouter };
