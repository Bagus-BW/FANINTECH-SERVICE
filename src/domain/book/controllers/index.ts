import { Router } from "express";
import { createBookRouter } from "./create-book.controller";
import { updateBookRouter } from "./update-book.controller"; 
import { deleteBookRouter } from "./delete-book.controller"; 
import { findBookByIdRouter } from "./find-book-by-id.controller"; 
import { findBookAllRouter } from "./find-book-all.controller"; 

const bookRouter: Router = Router();

// Mount all user routes
bookRouter.use(findBookAllRouter);
bookRouter.use(findBookByIdRouter);
bookRouter.use(createBookRouter);
bookRouter.use(updateBookRouter);
bookRouter.use(deleteBookRouter);

export { bookRouter };
