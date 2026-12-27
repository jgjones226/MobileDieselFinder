import { defineConfig, type Plugin } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";

function excludeNodeDatabaseFromWorkers(): Plugin {
  return {
    name: "exclude-node-database-from-workers",
    enforce: "pre",
    resolveId(source) {
      if (
        source === "./db-node" ||
        source.endsWith("/db-node") ||
        source.endsWith("/db-node.ts") ||
        source === "pg" ||
        source === "@electric-sql/pglite"
      ) {
        return "\0cloudflare-node-db-stub";
      }
      return null;
    },
    load(id) {
      if (id === "\0cloudflare-node-db-stub") {
        return "export async function sql() { throw new Error('Postgres is not available on Cloudflare Workers'); }";
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [
    excludeNodeDatabaseFromWorkers(),
    vinext({
      cache: { cdn: staticAssetsAdapter() },
      prerender: { routes: "*" },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
