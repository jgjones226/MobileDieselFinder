export function isCloudflareWorkers(): boolean {
  if (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers") {
    return true;
  }
  return typeof (globalThis as { Cloudflare?: unknown }).Cloudflare !== "undefined";
}
