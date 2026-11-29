// Better Auth error codes (`@better-auth/core` BASE_ERROR_CODES) mapped to our
// own copy, so raw server messages never reach the page.
const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "That email and password don't match. Check them and try again.",
  USER_ALREADY_EXISTS: "An account with this email already exists. Sign in instead.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "An account with this email already exists. Sign in instead.",
  PASSWORD_TOO_SHORT: "Your password needs at least 8 characters.",
  PASSWORD_TOO_LONG: "Your password can be at most 128 characters.",
  INVALID_EMAIL: "Enter a valid email address, like name@example.com.",
};

export const NETWORK_ERROR_MESSAGE =
  "We couldn't reach Atelier. Check your connection and try again.";

export function authErrorMessage(error: { code?: string; status?: number }): string {
  if (error.code && MESSAGES[error.code]) return MESSAGES[error.code];
  if (error.status === 429) return "Too many attempts. Wait a minute, then try again.";
  return "Something went wrong on our side. Please try again in a moment.";
}
