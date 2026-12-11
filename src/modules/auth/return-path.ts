export function joinReturnPath(value: string | string[] | undefined) {
  // Organizer invite tokens are opaque, URL-safe values. Never redirect to an external URL.
  return typeof value === "string" && /^\/join\/[A-Za-z0-9_-]{1,256}$/.test(value)
    ? value
    : undefined;
}

export function authPageHref(path: "/login" | "/register", returnTo?: string) {
  return returnTo ? `${path}?returnTo=${encodeURIComponent(returnTo)}` : path;
}
