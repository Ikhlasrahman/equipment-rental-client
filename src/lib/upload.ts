// Browser side: send a picture to our /api/upload route and get back its imgbb URL
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", file);

  const res = await fetch("/api/upload", { method: "POST", body: form });
  const body = await res.json().catch(() => null);

  if (!res.ok) throw new Error(body?.message ?? "Upload failed");
  return body.url as string;
}
