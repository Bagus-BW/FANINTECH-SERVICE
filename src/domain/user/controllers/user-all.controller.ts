import { Router } from "express";
import { GetAllUserUseCase } from "../use-cases/use-all.usecase";
import { UserAllService } from "../services/user-all.service";
import { ApiResponse } from "../../../utils/response";
import { authenticate } from "../../../infra/middleware/auth.middleware";

const router: Router = Router();
const userAllService = new UserAllService();
const getAllUserUseCase = new GetAllUserUseCase(userAllService);

/**
 * @swagger
 * /users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get all users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: size
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: is_active
 *         schema:
 *           type: boolean
 *         description: Filter by active status
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         description: Filter by name or email
 *     responses:
 *       200:
 *         description: Users fetched successfully
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 *       404:
 *         description: User not found
 */


router.get("/", authenticate, async (req, res, next) => {
  try {
    const { page = 1, size = 10, is_active, keyword } = req.query;
    const filters: any = {};

    if (is_active !== "all") filters.is_active = is_active === "true";
    if (keyword) filters.keyword = String(keyword);

    const { data, pagination } = await getAllUserUseCase.execute(Number(page), Number(size), filters);

    res.json(ApiResponse.successWithPagination(
      data,
      pagination.page,
      pagination.size,
      pagination.total_items,
      "Users fetched successfully",
      200
    ));
  } catch (err) {
    next(err);
  }
});

export { router as userAllRouter };
