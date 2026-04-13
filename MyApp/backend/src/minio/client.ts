import { Client } from "minio";
import { config } from "../config";

export const minioClient = new Client({
  endPoint: config.MINIO_ENDPOINT,
  port: config.MINIO_PORT,
  useSSL: config.MINIO_USE_SSL,
  accessKey: config.MINIO_ACCESS_KEY,
  secretKey: config.MINIO_SECRET_KEY,
});

export async function initBucket(): Promise<void> {
  const exists = await minioClient.bucketExists(config.MINIO_BUCKET_NAME);
  if (!exists) {
    await minioClient.makeBucket(config.MINIO_BUCKET_NAME);
  }
}
