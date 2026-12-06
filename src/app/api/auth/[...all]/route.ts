import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

// Every request to /api/auth/* (sign-up, sign-in, Google callback, session, token...)
// is handled by BetterAuth
export const { GET, POST } = toNextJsHandler(auth);
