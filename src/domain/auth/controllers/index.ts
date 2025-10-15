import { Router } from "express";
import { registerRouter } from "./register.controller";
import { loginRouter } from "./login.controller";
import { verifyRouter } from "./verify.controller";
import { forgotPasswordRouter } from "./forgot-password.controller";

const authRouter: Router = Router();

// Mount all auth routes
authRouter.use(registerRouter);
authRouter.use(loginRouter);
authRouter.use(verifyRouter);
authRouter.use(forgotPasswordRouter);

export { authRouter };
