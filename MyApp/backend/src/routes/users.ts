import { Router } from "express";
import { getMe, patchSettings } from "../controllers/usersController";
import { authMiddleware } from "../middleware/auth";
import { patchSettingsSchema, validate } from "../middleware/validate";

const router = Router();

router.get("/me", authMiddleware, getMe);
router.patch(
  "/me/settings",
  authMiddleware,
  validate(patchSettingsSchema),
  patchSettings,
);

export default router;
