import { day, type Result } from '@scam-simulator/story';
import type { FastifyInstance } from 'fastify';
import pg from 'pg';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.ts';
import { startLocalPostgres } from '../src/local.ts';
import { TallyStore } from '../src/tallies.ts';

let database: Awaited<ReturnType<typeof startLocalPostgres>>;
let pool: pg.Pool;
let app: FastifyInstance;

const goodDay = Object.fromEntries(
  day.episodes.map(({ id, kind }) => [id, kind === 'scam' ? 'safe' : 'kept']),
) as Record<string, Result>;
const send = (payload: object) => app.inject({ method: 'POST', url: '/api/days', payload });

beforeAll(async () => {
  database = await startLocalPostgres('.data/test');
  pool = new pg.Pool({ connectionString: database.url, max: 5 });
  pool.on('error', () => {});
  const store = new TallyStore(pool);
  await store.prepare();
  app = await createApp({ day, store, requestsPerMinute: 1000 });
});
afterAll(async () => {
  await app?.close();
  await pool?.end();
  await database?.stop();
});
beforeEach(() => pool.query('truncate tallies'));

describe('API', () => {
  it('counts a day', async () => {
    expect((await send(goodDay)).statusCode).toBe(201);
    const { tallies } = (await send({ ...goodDay, job: 'lost' })).json();
    expect(tallies.rider).toEqual({ kept: 2 });
    expect(tallies.job).toEqual({ safe: 1, lost: 1 });
    expect((await app.inject('/api/tallies')).json()).toEqual({ tallies });
  });

  it('loses no day when many arrive at once', async () => {
    const bad = { ...goodDay, inspector: 'lost', 'lent-code': 'taken' };
    const answers = await Promise.all(
      Array.from({ length: 200 }, (_, i) => send(i % 2 === 0 ? goodDay : bad)),
    );
    expect(answers.every(({ statusCode }) => statusCode === 201)).toBe(true);
    const { tallies } = (await app.inject('/api/tallies')).json();
    expect(tallies.rider).toEqual({ kept: 200 });
    expect(tallies.inspector).toEqual({ safe: 100, lost: 100 });
  });

  it.each([
    ['a missing event', { rider: 'kept' }],
    ['an unknown event', { ...goodDay, other: 'safe' }],
    ['an ending that this event does not have', { ...goodDay, rider: 'lost' }],
    ['something else', { ...goodDay, rider: ['kept'] }],
  ])('refuses %s', async (_, body) => {
    expect((await send(body)).statusCode).toBe(400);
    expect((await app.inject('/api/tallies')).json()).toEqual({ tallies: {} });
  });

  it('stores sums only', async () => {
    await send(goodDay);
    const { rows } = await pool.query(
      `select column_name from information_schema.columns where table_name = 'tallies'`,
    );
    expect(rows.map((row) => row.column_name).sort()).toEqual(['count', 'episode', 'result']);
  });

  it('limits how often one address can write', async () => {
    const strict = await createApp({ day, store: new TallyStore(pool), requestsPerMinute: 2 });
    const codes = [];
    for (let i = 0; i < 3; i++) codes.push((await strict.inject('/api/tallies')).statusCode);
    expect(codes).toEqual([200, 200, 429]);
    await strict.close();
  });

  it('says so when the database is away, without details', async () => {
    const gone = new pg.Pool({ connectionString: 'postgres://nobody:secret@127.0.0.1:1/none' });
    const alone = await createApp({ day, store: new TallyStore(gone), requestsPerMinute: 10 });
    expect((await alone.inject('/api/health')).statusCode).toBe(503);
    const answer = await alone.inject('/api/tallies');
    expect(answer.statusCode).toBe(500);
    expect(answer.body).not.toMatch(/secret|ECONN|127/);
    await alone.close();
    await gone.end();
  });
});
