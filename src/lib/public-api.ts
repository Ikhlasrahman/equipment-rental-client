const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Server-side fetch for PUBLIC routes (no login needed), used by server components.
// cache: "no-store" = always ask the API, so new or approved equipment shows up at once.
export async function publicFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<T>;
}
