import type { Ending, Store, Tallies } from './tallies.ts';

/**
 * The same count in Supabase. The key is a public one: it can only call the two functions in
 * supabase/migrations, which check every day again.
 */
export class SupabaseStore implements Store {
  private readonly url: string;
  private readonly key: string;

  constructor(url: string, key: string) {
    this.url = url;
    this.key = key;
  }

  async add(endings: Ending[]): Promise<void> {
    const day = Object.fromEntries(endings.map(({ episode, result }) => [episode, result]));
    await this.call('add_day', { day });
  }

  read(): Promise<Tallies> {
    return this.call('read_tallies', {}) as Promise<Tallies>;
  }

  async isReady(): Promise<boolean> {
    return this.read().then(
      () => true,
      () => false,
    );
  }

  private async call(name: string, body: object): Promise<unknown> {
    const response = await fetch(`${this.url}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: this.key, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`${name} answered ${response.status}`);
    return response.json();
  }
}
