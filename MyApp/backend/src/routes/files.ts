import { Router } from "express";
import { getFile, uploadFile } from "../controllers/filesController";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/upload", authMiddleware, uploadFile);
router.get("/:fileId", getFile);

export default router;
