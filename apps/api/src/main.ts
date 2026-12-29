import { day } from '@scam-simulator/story';
import pg from 'pg';
import { createApp } from './app.ts';
import { config } from './config.ts';
import { TallyStore } from './tallies.ts';

/** Starts the API, with its own PostgreSQL when no other one is given. */
const local = config.databaseUrl
  ? null
  : await import('./local.ts').then(({ startLocalPostgres }) => startLocalPostgres('.data/api'));

const pool = new pg.Pool({
  connectionString: config.databaseUrl ?? local?.url,
  max: 5,
  connectionTimeoutMillis: 3000,
});
// A lost connection is replaced by the next request. It must not end the server.
pool.on('error', () => {});
const store = new TallyStore(pool);
await store.prepare();

const app = await createApp({
  day,
  store,
  requestsPerMinute: config.requestsPerMinute,
  logger: true,
});
await app.listen({ port: config.port, host: config.host });

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, async () => {
    await app.close();
    await pool.end();
    await local?.stop();
    process.exit(0);
  });
}
