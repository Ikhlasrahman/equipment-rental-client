import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient, type Db } from "mongodb";

// The same Atlas database the Express server uses.
//
// If the very first connection attempt times out, the MongoDB driver closes
// the client for good, and every later query fails with "Topology is closed".
// On Vercel one function instance serves many requests, so a single slow
// start would break login and sign-up until the instance restarts.
// So we keep the client in a variable and make a fresh one once it closes.
let current: MongoClient | null = null;

function liveClient(): MongoClient {
  if (!current) {
    const fresh = new MongoClient(process.env.MONGODB_URI as string, {
      serverSelectionTimeoutMS: 10_000, // fail in 10 s instead of 30 s
    });
    fresh.on("topologyClosed", () => {
      if (current === fresh) current = null; // next request reconnects
    });
    current = fresh;
  }
  return current;
}

// BetterAuth keeps the `db` and `client` it is given, so we hand it stand-ins
// (Proxies) that forward every call to whichever client is alive right now.
function forward<T extends object>(target: () => T): T {
  return new Proxy({} as T, {
    get(_, key) {
      const real = target();
      const value = Reflect.get(real, key, real);
      return typeof value === "function" ? value.bind(real) : value;
    },
  });
}

const client = forward(liveClient);
const db = forward<Db>(() => liveClient().db(process.env.DB_NAME));

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  // Email + password sign-up and login
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6, // the assignment's rule (BetterAuth's default is 8)
  },

  // "Continue with Google"
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  // Extra fields saved on every user, next to name, email and image
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "customer", // everyone starts as a customer, Google users too
        input: false, // nobody can choose their own role when signing up
      },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },

  plugins: [
    // Issues a signed JWT the Express server can verify (used from Phase 4)
    jwt({
      jwt: {
        expirationTime: "1h",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          role: user.role,
        }),
      },
    }),
    // Lets server actions set login cookies. Must be the LAST plugin.
    nextCookies(),
  ],
});
