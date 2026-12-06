import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import type { auth } from "./auth";

// The browser-side half of BetterAuth. It calls /api/auth/* on this same site.
export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<typeof auth>(), // so TypeScript knows about role, phone, address
    jwtClient(), // adds authClient.token() for getting a JWT
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
