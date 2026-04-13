// ── Auth ──────────────────────────────────────────────────────────────────────

export interface RegisterRequestBody {
  fullName: string;
  email: string;
  password: string;
}

export interface RegisterResponseBody {
  userId: string;
  token: string;
  email: string;
}

export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface LoginResponseBody {
  userId: string;
  token: string;
  email: string;
  theme: "light" | "dark";
}

export interface LogoutResponseBody {
  message: string;
}

// ── Users ─────────────────────────────────────────────────────────────────────

export interface UserMeResponseBody {
  userId: string;
  email: string;
  fullName: string;
  theme: "light" | "dark";
}

export interface PatchSettingsRequestBody {
  theme: "light" | "dark";
}

export interface PatchSettingsResponseBody {
  theme: "light" | "dark";
  darkBackground?: "#000000";
  lightBackground?: "#FFFFFF";
}

// ── Files ─────────────────────────────────────────────────────────────────────

export interface FileUploadResponseBody {
  fileId: string;
  url: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
}

export interface FileMetadataResponseBody {
  fileId: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  presignedUrl: string;
  expiresAt: string; // ISO 8601
}

// ── Errors ────────────────────────────────────────────────────────────────────

export interface ApiErrorResponseBody {
  error: string;
}

// ── Client-side (React Native) ────────────────────────────────────────────────

export interface ApiError extends Error {
  statusCode: number;
  message: string;
}
