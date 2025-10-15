import { Router } from "express";
import { authRouter } from "./domain/auth/controllers";
import { userRouter } from "./domain/user/controllers";
import { bookRouter } from "./domain/book/controllers";

const router: Router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/books", bookRouter);

export { router };
