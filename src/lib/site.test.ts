import { afterEach, describe, expect, it, vi } from "vitest";

const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

afterEach(() => {
  if (originalSiteUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
  vi.resetModules();
});

describe("canonical site URL", () => {
  it("defaults to the apex production domain", async () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const { SITE_URL, absoluteUrl } = await import("./site");
    expect(SITE_URL).toBe("https://mobiledieselfinder.com");
    expect(absoluteUrl("/guides")).toBe("https://mobiledieselfinder.com/guides");
  });

  it("uses NEXT_PUBLIC_SITE_URL when configured", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://mobiledieselfinder.com/";
    const { SITE_URL } = await import("./site");
    expect(SITE_URL).toBe("https://mobiledieselfinder.com");
  });
});
