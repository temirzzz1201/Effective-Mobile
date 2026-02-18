import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { adminOnly } from "../middlewares/role.middleware";

const userRouter = Router();

userRouter.get("/:id", authMiddleware, UserController.getById);
userRouter.get("/", authMiddleware, adminOnly, UserController.getAll);
userRouter.patch("/block/:id", authMiddleware, UserController.block);

export default userRouter;
