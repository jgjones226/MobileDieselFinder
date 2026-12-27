import { isCloudflareWorkers } from "./cloudflare-runtime";

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (isCloudflareWorkers()) {
    const { sql: d1Sql } = await import("./db-d1");
    return d1Sql<T>(text, params);
  }
  const { sql: nodeSql } = await import("./db-node");
  return nodeSql<T>(text, params);
}
