import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Vercel rejects request bodies over 4.5 MB, so we stop a little below that
const MAX_SIZE = 4 * 1024 * 1024;

// POST /api/upload  (form field "image")
// The browser sends the picture HERE, and this server code forwards it to imgbb.
// That way the imgbb API key stays on the server and never reaches the browser.
export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return Response.json({ message: "Please log in first" }, { status: 401 });
  }

  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return Response.json({ message: "Image upload is not set up (IMGBB_API_KEY)" }, { status: 500 });
  }

  const form = await request.formData();
  const image = form.get("image");
  if (!(image instanceof File)) {
    return Response.json({ message: "Choose an image to upload" }, { status: 400 });
  }
  if (!image.type.startsWith("image/")) {
    return Response.json({ message: "The file must be an image" }, { status: 400 });
  }
  if (image.size > MAX_SIZE) {
    return Response.json({ message: "The image must be 4 MB or smaller" }, { status: 400 });
  }

  const body = new FormData();
  body.append("image", image);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, { method: "POST", body });
  const result = await res.json().catch(() => null);

  if (!res.ok || !result?.data?.display_url) {
    return Response.json({ message: "Upload failed. Try another image." }, { status: 502 });
  }
  return Response.json({ url: result.data.display_url as string });
}
