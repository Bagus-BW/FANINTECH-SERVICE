import { Router } from "express";
import { ApiResponse } from "../../../utils/response";
import { CreateBookService } from "../services/create-book.service";
import { CreateBookUseCase } from "../use-cases/create-book.usecase";
import { authenticate } from "../../../infra/middleware/auth.middleware";
import { upload } from "../../../infra/middleware/upload.middleware";
import path from "path";

const router: Router = Router();
const createBookService = new CreateBookService();
const createBookUseCase = new CreateBookUseCase(createBookService);

/**
 * @swagger
 * /books:
 *   post:
 *     tags:
 *       - Books
 *     summary: Create a new book
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - description
 *               - thumbnail
 *               - rating
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               description:
 *                 type: string
 *               rating:
 *                 type: integer
 *                 default: 0
 *               thumbnail:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Book created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized (invalid or missing JWT)
 */


router.post(
  "/", 
  authenticate,
  upload.single("thumbnail"), 
  async (req, res, next) => {
    try {
      const { title, author, description, rating } = req.body;

      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const relativePath = path
        .relative(process.cwd(), req.file.path)
        .replace(/\\/g, "/");

      const fileUrl = `/uploads/${req.file.filename}`;

      const book = await createBookUseCase.execute({
        title,
        author,
        description,
        rating: rating ? Number(rating) : 0,
        thumbnail: fileUrl,
      });
      res.status(201).json(ApiResponse.success(book, "Book created successfully", 201));
    } catch (err) {
      next(err);
    }
  }
);

export { router as createBookRouter };
