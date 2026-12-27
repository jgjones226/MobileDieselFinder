declare module "cloudflare:workers" {
  export const env: {
    DB?: {
      prepare: (query: string) => {
        bind: (...params: unknown[]) => {
          all: <T>() => Promise<{ results?: T[] }>;
        };
      };
    };
    ADMIN_SUBMISSIONS_TOKEN?: string;
    NEXT_PUBLIC_SITE_URL?: string;
  };
}
