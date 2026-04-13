import { NextFunction, Request, Response } from "express";
import { pool } from "../db/client";
import { PatchSettingsResponseBody, UserMeResponseBody } from "../types/api";

export async function getMe(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const userId = res.locals.userId as string;
    const result = await pool.query(
      "SELECT u.id, u.email, u.full_name, s.theme FROM users u JOIN user_settings s ON s.user_id = u.id WHERE u.id = $1",
      [userId],
    );
    const row = result.rows[0];
    res.status(200).json({
      userId: row.id,
      email: row.email,
      fullName: row.full_name,
      theme: row.theme,
    } as UserMeResponseBody);
  } catch (err) {
    next(err);
  }
}

export async function patchSettings(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const userId = res.locals.userId as string;
    const { theme } = req.body;
    await pool.query(
      "UPDATE user_settings SET theme = $1, updated_at = NOW() WHERE user_id = $2 RETURNING theme",
      [theme, userId],
    );
    let response: PatchSettingsResponseBody;
    if (theme === "dark") {
      response = { theme: "dark", darkBackground: "#000000" };
    } else {
      response = { theme: "light", lightBackground: "#FFFFFF" };
    }
    res.status(200).json(response);
  } catch (err) {
    next(err);
  }
}
