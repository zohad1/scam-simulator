import rateLimit from '@fastify/rate-limit';
import type { Day, Result } from '@scam-simulator/story';
import Fastify, { type FastifyInstance } from 'fastify';
import { dayBody, toEndings } from './endings.ts';
import type { Store } from './tallies.ts';

interface Options {
  /** The story whose endings are counted. */
  day: Day;
  store: Store;
  requestsPerMinute: number;
  logger?: boolean;
  /** Takes the address of a visitor from the header that the proxy sets. */
  isBehindProxy?: boolean;
}

export async function createApp(options: Options): Promise<FastifyInstance> {
  const { day, store, requestsPerMinute, logger = false, isBehindProxy = false } = options;
  const app = Fastify({
    trustProxy: isBehindProxy,
    // Addresses are used for the limit, in memory. They are never written down.
    logger: logger ? { serializers: { req: ({ method, url }) => ({ method, url }) } } : false,
    bodyLimit: 2048,
    // Wrong fields are refused, not silently dropped.
    ajv: { customOptions: { removeAdditional: false, coerceTypes: false } },
  });
  await app.register(rateLimit, { max: requestsPerMinute, timeWindow: '1 minute' });

  app.setErrorHandler((error: Error & { statusCode?: number }, request, reply) => {
    const status = error.statusCode ?? 500;
    if (status >= 500) request.log.error(error);
    const message = status >= 500 ? 'The count is not available.' : error.message;
    return reply.code(status).send({ error: { message } });
  });

  app.get('/api/health', async (_, reply) => {
    const isReady = await store.isReady();
    return reply.code(isReady ? 200 : 503).send({ status: isReady ? 'ok' : 'no database' });
  });

  app.get('/api/tallies', async (_, reply) => {
    reply.header('cache-control', 'public, max-age=60');
    return { tallies: await store.read() };
  });

  app.post<{ Body: Record<string, Result> }>(
    '/api/days',
    { schema: { body: dayBody(day) } },
    async ({ body }, reply) => {
      await store.add(toEndings(body));
      return reply.code(201).send({ tallies: await store.read() });
    },
  );

  return app;
}
