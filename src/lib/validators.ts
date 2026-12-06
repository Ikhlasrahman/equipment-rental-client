// The assignment's password rule: an uppercase letter, a lowercase letter, and at least 6 characters.
// Returns an error message, or null when the password is fine.
export function validatePassword(password: string): string | null {
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Password must include an uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must include a lowercase letter.";
  return null;
}

// Only allow redirects to our own pages ("/dashboard"), never to other sites ("//evil.com").
export function safeRedirect(value: unknown, fallback = "/"): string {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : fallback;
}
