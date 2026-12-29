import { readFile } from 'node:fs/promises';
import { day } from '@scam-simulator/story';
import pg from 'pg';
import { afterAll, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { createApp } from '../src/app.ts';
import { possibleEndings } from '../src/endings.ts';
import { startLocalPostgres } from '../src/local.ts';
import { SupabaseStore } from '../src/supabase.ts';

const migration = new URL(
  '../../../supabase/migrations/20261229055500_tallies.sql',
  import.meta.url,
);
const goodDay = Object.fromEntries(
  day.episodes.map(({ id, kind }) => [id, kind === 'scam' ? 'safe' : 'kept']),
);

let database: Awaited<ReturnType<typeof startLocalPostgres>>;
let owner: pg.Pool;
/** Has the rights of a visitor. */
let visitor: pg.Pool;

beforeAll(async () => {
  database = await startLocalPostgres('.data/test-supabase');
  owner = new pg.Pool({ connectionString: database.url, max: 2 });
  await owner.query('create role anon nologin; create role authenticated nologin');
  await owner.query(await readFile(migration, 'utf8'));
  visitor = new pg.Pool({ connectionString: database.url, max: 5, options: '-c role=anon' });
  for (const pool of [owner, visitor]) pool.on('error', () => {});
});
afterAll(async () => {
  await visitor?.end();
  await owner?.end();
  await database?.stop();
});
beforeEach(() => owner.query('update private.tallies set count = 0'));

const add = (body: unknown) => visitor.query('select add_day($1)', [JSON.stringify(body)]);
const read = async () => (await visitor.query('select read_tallies() as sums')).rows[0].sums;

it('knows exactly the endings of the story', async () => {
  const { rows } = await owner.query('select episode, result from private.tallies');
  const inStory = [...possibleEndings(day)].flatMap(([id, ends]) =>
    [...ends].map((e) => `${id} ${e}`),
  );
  expect(rows.map(({ episode, result }) => `${episode} ${result}`).sort()).toEqual(inStory.sort());
});

it('loses no day when many arrive at once', async () => {
  const bad = { ...goodDay, inspector: 'lost', 'lent-code': 'taken' };
  await Promise.all(Array.from({ length: 200 }, (_, i) => add(i % 2 ? goodDay : bad)));
  expect(await read()).toMatchObject({ rider: { kept: 200 }, inspector: { safe: 100, lost: 100 } });
});

it.each([
  ['a missing event', { rider: 'kept' }],
  ['an unknown event', { ...goodDay, other: 'safe' }],
  ['an ending that this event does not have', { ...goodDay, rider: 'lost' }],
  ['a list', ['kept']],
  ['nothing', null],
])('refuses %s, and counts none of it', async (_, body) => {
  await expect(add(body)).rejects.toThrow('This is not a day.');
  expect(await read()).toEqual({});
});

it('lets visitors do nothing else', async () => {
  for (const query of [
    'select * from private.tallies',
    'update private.tallies set count = 9',
    'delete from private.tallies',
  ])
    await expect(visitor.query(query)).rejects.toThrow('permission denied');
});

it('is asked by the server in the same way as the other store', async () => {
  const asked = vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
    const { day } = JSON.parse(String(init?.body));
    if (String(url).endsWith('/rest/v1/rpc/add_day')) await add(day);
    return Response.json(await read());
  });
  const store = new SupabaseStore('https://project.example', 'public-key');
  const app = await createApp({ day, store, requestsPerMinute: 100, isBehindProxy: true });
  const answer = await app.inject({ method: 'POST', url: '/api/days', payload: goodDay });
  expect(answer.statusCode).toBe(201);
  expect(answer.json().tallies.rider).toEqual({ kept: 1 });
  asked.mockImplementation(async () => new Response('paused', { status: 540 }));
  expect((await app.inject('/api/health')).statusCode).toBe(503);
  expect((await app.inject('/api/tallies')).json()).toEqual({
    error: { message: 'The count is not available.' },
  });
  asked.mockRestore();
  await app.close();
});
