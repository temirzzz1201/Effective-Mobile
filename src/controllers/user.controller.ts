import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { AuthRequest } from "../middlewares/auth.middleware";

export class UserController {
  static async getById(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);

    if (req.user?.role !== "admin" && req.user?.id !== id)
      return res.status(403).json({ message: "Forbidden" });

    const user = await UserService.getById(id);
    res.json(user);
  }

  static async getAll(req: AuthRequest, res: Response) {
    const users = await UserService.getAll();
    res.json(users);
  }

  static async block(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);

    if (req.user?.role !== "admin" && req.user?.id !== id)
      return res.status(403).json({ message: "Forbidden" });

    await UserService.blockUser(id);
    res.json({ message: "User blocked" });
  }
}
