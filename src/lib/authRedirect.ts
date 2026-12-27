const BLOCKED_EXACT = new Set(["/family-tree", "/admin/family-tree"]);

/**
 * Validates a callbackUrl so it is always a safe same-origin relative path
 * and never loops back into auth pages.
 */
export function getSafeCallbackUrl(
  raw?: string | null,
  fallback = "/dashboard"
): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return fallback;
  if (trimmed.startsWith("/login") || trimmed.startsWith("/register")) {
    return fallback;
  }
  const pathOnly = trimmed.split("?")[0].split("#")[0];
  if (BLOCKED_EXACT.has(pathOnly)) return fallback;
  return trimmed;
}

/**
 * Builds a /login URL preserving the user's current page as callbackUrl.
 * Root "/" keeps the default "/dashboard" landing on normal login.
 */
export function buildLoginHref(currentUrl?: string | null): string {
  if (!currentUrl) return "/login";
  const pathOnly = currentUrl.split("?")[0].split("#")[0];
  if (
    pathOnly === "/" ||
    pathOnly.startsWith("/login") ||
    pathOnly.startsWith("/register") ||
    BLOCKED_EXACT.has(pathOnly)
  ) {
    return "/login";
  }
  return `/login?callbackUrl=${encodeURIComponent(currentUrl)}`;
}

/**
 * Builds a /register URL preserving callbackUrl when present.
 */
export function buildRegisterHref(callbackUrl?: string | null): string {
  const safe = getSafeCallbackUrl(callbackUrl, "");
  if (!safe || safe === "/dashboard") return "/register";
  return `/register?callbackUrl=${encodeURIComponent(safe)}`;
}
