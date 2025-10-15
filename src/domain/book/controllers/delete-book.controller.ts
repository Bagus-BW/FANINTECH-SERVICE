import { Router } from "express";
import { ApiResponse } from "../../../utils/response";
import { DeleteBookService } from "../services/delete-book.service";
import { DeleteBookUseCase } from "../use-cases/delete-book.usecase";
import { authenticate } from "../../../infra/middleware/auth.middleware";

const router: Router = Router();
const deleteBookService = new DeleteBookService();
const deleteBookUseCase = new DeleteBookUseCase(deleteBookService);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     tags: 
 *       - Books
 *     summary: Delete a book by ID
 *     description: Deletes a book from the system by its unique ID.
 *     security:
 *       - bearerAuth: []   # jika pakai JWT
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the book to delete
 *     responses:
 *       200:
 *         description: Book deleted successfully
 *       404:
 *         description: Book not found
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 */


router.delete("/:id", authenticate, async (req, res, next) => {
  try {
		const { id } = req.params;

    if (!id) {
      return res.status(400).json(ApiResponse.error("Book ID is required"));
    }

    const deleted = await deleteBookUseCase.execute(id);
    res.json(ApiResponse.success(deleted, "Book deleted successfully"));
  } catch (err) {
    next(err);
  }
});

export { router as deleteBookRouter };
