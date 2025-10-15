import { Router } from "express";
import { ApiResponse } from "../../../utils/response";
import { authenticate } from "../../../infra/middleware/auth.middleware";
import { FindBookAllService } from "../services/find-book-all.service";
import { FinBookAllUseCase } from "../use-cases/find-book-all.usecase";

const router: Router = Router();
const findBookAllService = new FindBookAllService();
const finBookAllUseCase = new FinBookAllUseCase(findBookAllService);

/**
 * @swagger
 * /books:
 *   get:
 *     tags:
 *      - Books
 *     summary: Get all book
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
 *         name: keyword
 *         schema:
 *           type: string
 *         description: Filter by title or author
 *       - in: query
 *         name: rating
 *         schema:
 *           type: integer
 *           example: 5
 *         description: Filter books by exact rating
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *           example: "2025-10-14"
 *         description: Filter books by creation or publication date
 *     responses:
 *       200:
 *         description: Books fetched successfully
 *       404:
 *         description: Boook not found
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 */


router.get("/", async (req, res, next) => {
  try {
    const { page = 1, size = 10, keyword, rating, date } = req.query;
    const filters: any = {};

    if (keyword && typeof keyword === "string") filters.keyword = keyword;

    if (rating && !isNaN(Number(rating))) filters.rating = Number(rating);
    
    if (date && typeof date === "string" && !isNaN(Date.parse(date))) {
      filters.date = new Date(date);
    }


    const { data, pagination } = await finBookAllUseCase.execute(Number(page), Number(size), filters);

    res.json(ApiResponse.successWithPagination(
      data,
      pagination.page,
      pagination.size,
      pagination.total_items,
      "Books fetched successfully",
      200
    ));
  } catch (err) {
    next(err);
  }
});

export { router as findBookAllRouter };
