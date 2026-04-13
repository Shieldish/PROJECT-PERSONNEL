function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.log(`Missing required env var: ${name}`);
    process.exit(1);
  }
  return value;
}

export const config = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: parseInt(process.env.PORT ?? "3000", 10),
  DATABASE_URL: requireEnv("DATABASE_URL"),
  REDIS_URL: requireEnv("REDIS_URL"),
  JWT_SECRET: requireEnv("JWT_SECRET"),
  ALLOWED_ORIGINS: requireEnv("ALLOWED_ORIGINS"),
  MINIO_ENDPOINT: requireEnv("MINIO_ENDPOINT"),
  MINIO_PORT: parseInt(process.env.MINIO_PORT ?? "9000", 10),
  MINIO_USE_SSL: process.env.MINIO_USE_SSL === "true",
  MINIO_ACCESS_KEY: requireEnv("MINIO_ACCESS_KEY"),
  MINIO_SECRET_KEY: requireEnv("MINIO_SECRET_KEY"),
  MINIO_BUCKET_NAME: requireEnv("MINIO_BUCKET_NAME"),
};

export const isProduction: boolean = config.NODE_ENV === "production";
