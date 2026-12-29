import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { expect, it } from 'vitest';

/** Every file that the function on Vercel loads, with the names of the packages it needs. */
async function load(file: URL, seen = new Map<string, string[]>()) {
  if (seen.has(file.href)) return seen;
  const code = stripTypeScriptTypes(await readFile(file, 'utf8'));
  const names = [...code.matchAll(/^(?:import|export)\b[^;]*?from '([^']+)'/gm)].map(
    (m) => m[1] ?? '',
  );
  seen.set(
    file.href,
    names.filter((name) => !name.startsWith('.')),
  );
  for (const name of names) if (name.startsWith('.')) await load(new URL(name, file), seen);
  return seen;
}

it('finds everything on Vercel, where packages of this repository have no compiled files', async () => {
  const files = await load(new URL('../../../api/index.ts', import.meta.url));
  expect(files.size).toBeGreaterThan(10);
  expect([...files.values()].flat().filter((name) => name.startsWith('@scam-simulator/'))).toEqual(
    [],
  );
});
