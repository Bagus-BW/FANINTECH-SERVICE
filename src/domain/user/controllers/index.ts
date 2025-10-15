import { Router } from "express";
import { userByJwtRouter } from "./user-by-jwt.controller";
import { userAllRouter } from "./user-all.controller"; 

const userRouter: Router = Router();

// Mount all user routes
userRouter.use(userByJwtRouter);
userRouter.use(userAllRouter);

export { userRouter };
