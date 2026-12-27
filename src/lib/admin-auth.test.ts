import { afterEach, describe, expect, it, vi } from "vitest";
import { clientIp, getAdminToken } from "./admin-auth";

const originalToken = process.env.ADMIN_SUBMISSIONS_TOKEN;
const originalNodeEnv = process.env.NODE_ENV;
const originalAppId = process.env.CURSOR_APP_ID;

afterEach(() => {
  restoreEnv("ADMIN_SUBMISSIONS_TOKEN", originalToken);
  restoreEnv("NODE_ENV", originalNodeEnv);
  restoreEnv("CURSOR_APP_ID", originalAppId);
  vi.unstubAllGlobals();
});

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

describe("admin auth", () => {
  it("falls back to the local development token only outside production and Workers", () => {
    delete process.env.ADMIN_SUBMISSIONS_TOKEN;
    delete process.env.CURSOR_APP_ID;
    process.env.NODE_ENV = "development";
    expect(getAdminToken()).toBe("local-dev-admin-token");
  });

  it("fails closed in production when the admin token is missing", () => {
    delete process.env.ADMIN_SUBMISSIONS_TOKEN;
    process.env.NODE_ENV = "production";
    expect(getAdminToken()).toBeNull();
  });

  it("fails closed on Cloudflare Workers when the admin token is missing", () => {
    delete process.env.ADMIN_SUBMISSIONS_TOKEN;
    process.env.NODE_ENV = "development";
    vi.stubGlobal("navigator", { userAgent: "Cloudflare-Workers" });
    expect(getAdminToken()).toBeNull();
  });
});

describe("client IP", () => {
  it("prefers CF-Connecting-IP over x-forwarded-for", () => {
    const request = new Request("https://mobiledieselfinder.com/api/submissions", {
      headers: {
        "cf-connecting-ip": "203.0.113.10",
        "x-forwarded-for": "198.51.100.20, 192.0.2.1",
      },
    });
    expect(clientIp(request)).toBe("203.0.113.10");
  });
});
