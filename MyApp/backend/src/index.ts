import app from "./app";
import { config } from "./config";
import { runMigrations } from "./db/migrate";
import { initBucket } from "./minio/client";

async function main() {
  try {
    await runMigrations();
  } catch (err) {
    console.error("Failed to run migrations:", err);
    process.exit(1);
  }

  try {
    await initBucket();
  } catch (err) {
    console.error("Failed to initialize MinIO bucket:", err);
    process.exit(1);
  }

  app.listen(config.PORT, () => {
    console.log(`API server listening on port ${config.PORT}`);
  });
}

main();
