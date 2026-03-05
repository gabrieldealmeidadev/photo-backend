import { Router } from "express";
import { UserController } from "../controller/UserController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";

const router = Router();
const userController = new UserController();

router.post("/", authMiddleware, roleMiddleware(["admin"]), (req, res) =>
  userController.create(req, res),
);

router.get("/", authMiddleware, roleMiddleware(["admin"]), (req, res) =>
  userController.list(req, res),
);

export default router;
