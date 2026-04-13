// Feature: docker-backend-infrastructure — Property-based test suite

import supertest from "supertest";
import app from "../app";
import { pool } from "../db/client";
import { redisClient } from "../redis/client";

export const request = supertest(app);

export async function resetState(): Promise<void> {
  await pool.query("DELETE FROM files");
  await pool.query("DELETE FROM user_settings");
  await pool.query("DELETE FROM users");
  await redisClient.flushdb();
}

beforeEach(async () => {
  await resetState();
});

afterAll(async () => {
  await pool.end();
  await redisClient.quit();
});

describe("Property-based tests", () => {
  it("scaffold", () => {
    expect(true).toBe(true);
  });
});
