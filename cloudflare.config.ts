import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "a01e536f818d2d7a6bd693a2f5e9c353",
  worker: defineWorker({
    name: "mobiledieselfinder",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-27",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: true,
    // Custom domains attach on deploy once the zone is active.
    domains: ["mobiledieselfinder.com", "www.mobiledieselfinder.com"],
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: "5a198c9b-af1a-43f5-8c25-96c42ff82167",
        name: "mobiledieselfinder",
      }),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://mobiledieselfinder.com"),
      ADMIN_SUBMISSIONS_TOKEN: bindings.secret(),
    },
  }),
});
