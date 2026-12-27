import { requestIsSameOrigin } from "@/lib/admin-auth";
import { insertSubmission, validateSubmission } from "@/lib/submissions";

const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const current = hits.get(key);
  if (!current || current.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 8;
}

export async function POST(request: Request) {
  if (!requestIsSameOrigin(request)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many submissions. Try later." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = validateSubmission(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const id = await insertSubmission(parsed.value);
  return Response.json({ ok: true, id }, { status: 201 });
}
