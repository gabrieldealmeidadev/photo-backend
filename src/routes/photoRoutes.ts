import { Router } from "express";
import { PhotoController } from "../controller/PhotoController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";
import { upload } from "../config/upload";

const router = Router();
const photoController = new PhotoController();

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["admin", "promotor"]),
  upload.single("image"),
  (req, res) => photoController.upload(req, res),
);

router.get("/", authMiddleware, roleMiddleware(["admin"]), (req, res) =>
  photoController.list(req, res),
);

router.get(
  "/:id/qrcode",
  authMiddleware,
  roleMiddleware(["admin"]),
  (req, res) => photoController.generateQrCode(req, res),
);

export default router;
