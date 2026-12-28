/** Settings come from the environment. Without DATABASE_URL, a private PostgreSQL is started. */
export const config = {
  port: Number(process.env.PORT ?? 3002),
  host: process.env.HOST ?? '127.0.0.1',
  databaseUrl: process.env.DATABASE_URL ?? null,
  /** Requests a minute from one address. */
  requestsPerMinute: 30,
};
