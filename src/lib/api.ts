import type { User } from "./types";
const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const TOKEN_KEY = "mentorlagbe_access_token";
export const getToken = () =>
  typeof window !== "undefined" ? sessionStorage.getItem(TOKEN_KEY) : null;
export const saveToken = (token: string) => {
  if (typeof window !== "undefined") sessionStorage.setItem(TOKEN_KEY, token);
};
export const clearToken = () => {
  if (typeof window !== "undefined") sessionStorage.removeItem(TOKEN_KEY);
};
export async function api<T = unknown>(
  path: string,
  options: RequestInit = {},
  auth = true,
): Promise<T> {
  const token = auth ? getToken() : null;
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData) && !headers.has("Content-Type"))
    headers.set("Content-Type", "application/json");
  headers.set(
    "Origin",
    typeof window === "undefined"
      ? "http://localhost:3000"
      : window.location.origin,
  );
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${BASE}${path}`, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(
      payload.message || payload.error || `Request failed (${response.status})`,
    );
  return payload as T;
}
export async function createJwt(): Promise<string> {
  const result = await api<{
    success: boolean;
    token: string;
    user: User;
  }>("/api/auth-tools/token", { method: "POST" }, false);

  saveToken(result.token);
  return result.token;
}
export const money = (amount: number) =>
  `৳${Number(amount || 0).toLocaleString("en-BD")}`;
export const dateLabel = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

export const errorMessage = (
  error: unknown,
  fallback = "Something went wrong.",
) => (error instanceof Error ? error.message : fallback);
