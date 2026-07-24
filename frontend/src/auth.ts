const KEY = "bi_token";

export function getToken(): string | null {
  return localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
}

export function setToken(token: string, remember: boolean) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem(KEY, token);
}

export function clearToken() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}

/** The signed-in email, read from the JWT payload (`sub`). */
export function getUserEmail(): string | null {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json).sub ?? null;
  } catch {
    return null;
  }
}

/** Display name = text before "@", dots become spaces, each word capitalized. */
export function getDisplayName(): string {
  const email = getUserEmail();
  if (!email) return "there";
  return email
    .split("@")[0]
    .split(".")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** Up to two initials from the local part (splits on . _ - or digits). */
export function getInitials(): string {
  const email = getUserEmail();
  if (!email) return "?";
  const parts = email
    .split("@")[0]
    .split(/[._\-0-9]+/)
    .filter(Boolean);
  const letters = (parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "");
  return (letters || email[0]).toUpperCase();
}
