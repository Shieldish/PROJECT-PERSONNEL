import { Router } from "express";
import { login, logout, register } from "../controllers/authController";
import { authMiddleware } from "../middleware/auth";
import {
    loginRateLimiter,
    registerRateLimiter,
} from "../middleware/rateLimiter";
import { loginSchema, registerSchema, validate } from "../middleware/validate";

const router = Router();

router.post(
  "/register",
  registerRateLimiter,
  validate(registerSchema),
  register,
);
router.post("/login", loginRateLimiter, validate(loginSchema), login);
router.post("/logout", authMiddleware, logout);

export default router;
