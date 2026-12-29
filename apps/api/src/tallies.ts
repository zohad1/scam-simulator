import type { Result } from '@scam-simulator/story';
import type pg from 'pg';

export type Ending = { episode: string; result: Result };
export type Tallies = Record<string, Partial<Record<Result, number>>>;

export interface Store {
  add(endings: Ending[]): Promise<void>;
  read(): Promise<Tallies>;
  isReady(): Promise<boolean>;
}

/**
 * Only sums are stored: how often each event ended in each way.
 * There is no row for a person or a day, so nothing can be traced back to anybody.
 */
export class TallyStore implements Store {
  private readonly pool: pg.Pool;

  constructor(pool: pg.Pool) {
    this.pool = pool;
  }

  async prepare(): Promise<void> {
    await this.pool.query(`
      create table if not exists tallies (
        episode text not null,
        result text not null,
        count bigint not null check (count > 0),
        primary key (episode, result)
      )`);
  }

  /** Counts one day. All of its endings are counted, or none. */
  async add(endings: Ending[]): Promise<void> {
    // One statement, so that two days at once cannot overwrite each other's sums.
    // Always in the same order, so that they cannot block each other either.
    await this.pool.query(
      `insert into tallies (episode, result, count)
       select episode, result, 1 from unnest($1::text[], $2::text[]) as day (episode, result)
       order by episode, result
       on conflict (episode, result) do update set count = tallies.count + 1`,
      [endings.map(({ episode }) => episode), endings.map(({ result }) => result)],
    );
  }

  async read(): Promise<Tallies> {
    const { rows } = await this.pool.query<{ episode: string; result: Result; count: string }>(
      'select episode, result, count from tallies order by episode, result',
    );
    const tallies: Tallies = {};
    for (const { episode, result, count } of rows) {
      tallies[episode] = { ...tallies[episode], [result]: Number(count) };
    }
    return tallies;
  }

  async isReady(): Promise<boolean> {
    return this.pool.query('select 1').then(
      () => true,
      () => false,
    );
  }
}
