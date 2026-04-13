import bcrypt from "bcrypt";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { pool } from "../db/client";
import { redisClient } from "../redis/client";
import { LoginResponseBody, RegisterResponseBody } from "../types/api";

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { fullName, email, password } = req.body;

    const hash = await bcrypt.hash(password, 12);

    let user: { id: string };
    try {
      const result = await pool.query<{ id: string }>(
        "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING id",
        [fullName, email, hash],
      );
      user = result.rows[0];
    } catch (err: any) {
      if (err.code === "23505") {
        res.status(409).json({ error: "Email already registered" });
        return;
      }
      throw err;
    }

    await pool.query("INSERT INTO user_settings (user_id) VALUES ($1)", [
      user.id,
    ]);

    const token = jwt.sign({ userId: user.id }, config.JWT_SECRET, {
      algorithm: "HS256",
    });

    await redisClient.set("session:" + token, user.id, "EX", 604800);

    res
      .status(201)
      .json({ userId: user.id, token, email } as RegisterResponseBody);
  } catch (err) {
    next(err);
  }
}

export async function login(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { email, password } = req.body;

    const userResult = await pool.query<{
      id: string;
      email: string;
      password_hash: string;
    }>("SELECT id, email, password_hash FROM users WHERE email = $1", [email]);

    const user = userResult.rows[0];
    if (!user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const settingsResult = await pool.query<{ theme: "light" | "dark" }>(
      "SELECT theme FROM user_settings WHERE user_id = $1",
      [user.id],
    );
    const settings = settingsResult.rows[0];

    const token = jwt.sign({ userId: user.id }, config.JWT_SECRET, {
      algorithm: "HS256",
    });

    await redisClient.set("session:" + token, user.id, "EX", 604800);

    res.status(200).json({
      userId: user.id,
      token,
      email: user.email,
      theme: settings.theme,
    } as LoginResponseBody);
  } catch (err) {
    next(err);
  }
}

export async function logout(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const authHeader = req.headers.authorization ?? "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : authHeader;

    await redisClient.del("session:" + token);

    res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    next(err);
  }
}
