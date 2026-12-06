import { authClient } from "./auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Browser-side fetch to our Express server.
// 1. asks BetterAuth for a fresh JWT  2. sends it as "Authorization: Bearer <token>"
// 3. turns error responses into thrown Errors, so callers can use try/catch
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const { data } = await authClient.token();

  const headers = new Headers(init.headers);
  if (data?.token) headers.set("Authorization", `Bearer ${data.token}`);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${API_URL}${path}`, { ...init, headers });
  const body = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(body?.message ?? `Request failed (${res.status})`);
  }
  return body as T;
}
