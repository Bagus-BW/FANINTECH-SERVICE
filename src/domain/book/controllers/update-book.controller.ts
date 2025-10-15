import { Router } from "express";
import { ApiResponse } from "../../../utils/response";
import { UpdateBookService } from "../services/update-book.service";
import { UpdateBookUseCase } from "../use-cases/update-book.usecase";
import { authenticate } from "../../../infra/middleware/auth.middleware";
import { upload } from "../../../infra/middleware/upload.middleware";

const router: Router = Router();
const updateBookService = new UpdateBookService();
const updateBookUseCase = new UpdateBookUseCase(updateBookService);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     tags:
 *       - Books
 *     summary: Update a book by ID
 *     description: Updates a book's details. You can optionally update the thumbnail image.
 *     security:
 *       - bearerAuth: []   # JWT required
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the book to update
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               description:
 *                 type: string
 *               thumbnail:
 *                 type: string
 *                 format: binary
 *               rating:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 5
 *     responses:
 *       200:
 *         description: Book updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Book not found
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 */

router.put(
  "/:id", 
  authenticate, 
  upload.single("thumbnail"), 
  async (req, res, next) => {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json(ApiResponse.error("Book ID is required"));
      }

      const { title, author, description, rating } = req.body;
      const thumbnail_path = req.file?.path;

      const updated = await updateBookUseCase.execute(id, {
        title,
        author,
        description,
        rating: rating ? Number(rating) : 0,
        thumbnail: thumbnail_path,
      });
      res.json(ApiResponse.success(updated, "Book updated successfully"));
    } catch (err) {
      next(err);
    }
  }
);

export { router as updateBookRouter };
