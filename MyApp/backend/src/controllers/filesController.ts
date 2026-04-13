import { NextFunction, Request, Response } from "express";
import multer, { MulterError } from "multer";
import { v4 as uuidv4 } from "uuid";
import { config } from "../config";
import { pool } from "../db/client";
import { minioClient } from "../minio/client";
import { FileMetadataResponseBody, FileUploadResponseBody } from "../types/api";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("INVALID_MIME_TYPE"));
    }
  },
}).single("file");

export function uploadFile(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  upload(req, res, async (err) => {
    if (err instanceof MulterError && err.code === "LIMIT_FILE_SIZE") {
      res.status(413).json({ error: "File size exceeds 10 MB limit" });
      return;
    }
    if (err instanceof Error && err.message === "INVALID_MIME_TYPE") {
      res.status(415).json({ error: "Unsupported file type" });
      return;
    }
    if (err) {
      next(err);
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: "No file provided" });
      return;
    }

    const fileId = uuidv4();
    const objectName = `${fileId}-${req.file.originalname}`;
    const userId = res.locals.userId as string;

    try {
      await minioClient.putObject(
        config.MINIO_BUCKET_NAME,
        objectName,
        req.file.buffer,
        req.file.size,
        { "Content-Type": req.file.mimetype },
      );
    } catch {
      res.status(503).json({ error: "File storage unavailable" });
      return;
    }

    const storageUrl = `${config.MINIO_ENDPOINT}:${config.MINIO_PORT}/${config.MINIO_BUCKET_NAME}/${objectName}`;

    await pool.query(
      "INSERT INTO files (id, owner_id, filename, mime_type, size_bytes, storage_url) VALUES ($1, $2, $3, $4, $5, $6)",
      [
        fileId,
        userId,
        req.file.originalname,
        req.file.mimetype,
        req.file.size,
        storageUrl,
      ],
    );

    res.status(201).json({
      fileId,
      url: storageUrl,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
    } as FileUploadResponseBody);
  });
}

export async function getFile(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { fileId } = req.params;
    const result = await pool.query(
      "SELECT id, filename, mime_type, size_bytes, storage_url FROM files WHERE id = $1",
      [fileId],
    );
    if (!result.rows[0]) {
      res.status(404).json({ error: "File not found" });
      return;
    }
    const file = result.rows[0];
    const objectName = file.storage_url.split("/").pop()!;
    const presignedUrl = await minioClient.presignedGetObject(
      config.MINIO_BUCKET_NAME,
      objectName,
      3600,
    );
    const expiresAt = new Date(Date.now() + 3600 * 1000).toISOString();

    res.status(200).json({
      fileId: file.id,
      filename: file.filename,
      mimeType: file.mime_type,
      sizeBytes: file.size_bytes,
      presignedUrl,
      expiresAt,
    } as FileMetadataResponseBody);
  } catch (err) {
    next(err);
  }
}
