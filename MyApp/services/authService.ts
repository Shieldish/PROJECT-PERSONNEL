import { AuthSession } from "../context/types";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}

export async function login(
  email: string,
  password: string,
): Promise<AuthSession> {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(response.status, data.error);
  }

  return { userId: data.userId, token: data.token, email: data.email };
}

export async function register(
  fullName: string,
  email: string,
  password: string,
): Promise<AuthSession> {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(response.status, data.error);
  }

  return { userId: data.userId, token: data.token, email: data.email };
}
