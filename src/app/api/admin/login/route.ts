import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  getAdminToken,
  requestIsSameOrigin,
  signAdminSession,
  tokensMatch,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!requestIsSameOrigin(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const token = getAdminToken();
  if (!token) {
    return Response.json({ error: "Admin review is locked until the access token is set." }, { status: 503 });
  }

  const body = (await request.json().catch(() => null)) as { token?: string } | null;
  const provided = body?.token?.trim() ?? "";
  if (!tokensMatch(provided, token)) {
    return Response.json({ error: "Invalid access token." }, { status: 401 });
  }

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, signAdminSession(token), {
    httpOnly: true,
    sameSite: "lax",
    secure: new URL(request.url).protocol === "https:",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return Response.json({ ok: true });
}
