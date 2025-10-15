import { Router } from "express";
import { ApiResponse } from "../../../utils/response";
import { FindBookByIdService } from "../services/find-book-by-id.service";
import { FindBookByIdUseCase } from "../use-cases/find-book-by-id.usecase";
import { authenticate } from "../../../infra/middleware/auth.middleware";

const router: Router = Router();
const findBookByIdService = new FindBookByIdService();
const findBookByIdUseCase = new FindBookByIdUseCase(findBookByIdService);

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     tags: 
 *       - Books
 *     summary: Get a book by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Book ID
 *     responses:
 *       200:
 *         description: Book found
 *       404:
 *         description: Book not found
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 */

router.get("/:id", authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json(ApiResponse.error("Book ID is required"));
    }

    const book = await findBookByIdUseCase.execute(id);
    res.json(ApiResponse.success(book, "Book retrieved successfully"));
  } catch (err) {
    next(err);
  }
});

export { router as findBookByIdRouter };
