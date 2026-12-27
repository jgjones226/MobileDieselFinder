import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "mdf_admin";

function published(): boolean {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
}

export function getAdminToken(): string | null {
  const token = process.env.ADMIN_SUBMISSIONS_TOKEN?.trim() ?? "";
  if (token !== "") return token;
  if (published()) return null;
  return "local-dev-admin-token";
}

export function signAdminSession(token: string): string {
  return createHmac("sha256", token).update("mobiledieselfinder-admin").digest("hex");
}

export function tokensMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdminRequest(): Promise<boolean> {
  const token = getAdminToken();
  if (!token) return false;
  const jar = await cookies();
  const cookie = jar.get(ADMIN_COOKIE)?.value ?? "";
  if (cookie === "") return false;
  return tokensMatch(cookie, signAdminSession(token));
}

export function requestIsSameOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin);
}
