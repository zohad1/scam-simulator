import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApp } from '../apps/api/src/app.ts';
import { SupabaseStore } from '../apps/api/src/supabase.ts';
import { day } from '../packages/story/src/index.ts';

/**
 * The same server as `apps/api`, as one function on Vercel. The key is meant to be public. What it
 * may do is decided in supabase/migrations.
 *
 * Vercel compiles each file to JavaScript, but a package of this repository still points to its
 * TypeScript. So everything that runs here is imported by its path, not by the name of the package.
 */
const {
  SUPABASE_URL = 'https://rgfqpkutmhwlfnwweyqs.supabase.co',
  SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_578tSqgUuaC2tmC9UFWyhg_vLREMp6l',
} = process.env;

const store = new SupabaseStore(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const app = await createApp({
  day,
  store,
  requestsPerMinute: 30,
  logger: true,
  isBehindProxy: true,
});
await app.ready();

export default (request: IncomingMessage, response: ServerResponse) => {
  app.server.emit('request', request, response);
};
