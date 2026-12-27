type D1Prepared = {
  bind: (...params: unknown[]) => D1Prepared;
  all: <T>() => Promise<{ results?: T[] }>;
};

type D1Binding = {
  prepare: (query: string) => D1Prepared;
};

function toSqlitePlaceholders(text: string): string {
  return text.replace(/\$(\d+)/g, "?");
}

function bindValue(value: unknown): unknown {
  if (Array.isArray(value)) return JSON.stringify(value);
  if (value instanceof Date) return value.toISOString();
  return value;
}

async function getD1(): Promise<D1Binding> {
  const { env } = await import("cloudflare:workers");
  const db = (env as { DB?: D1Binding }).DB;
  if (!db) {
    throw new Error("D1 binding DB is not configured");
  }
  return db;
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const db = await getD1();
  const statement = db.prepare(toSqlitePlaceholders(text)).bind(...params.map(bindValue));
  const result = await statement.all<T>();
  return result.results ?? [];
}
