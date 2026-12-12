import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// A key can have remote placements in one file and a local definition in another.
export function countPlacements(rows) {
  const local = new Set(rows.filter(row => row.remote === false).map(row => row.key));
  const keys = new Set();
  let total = 0;
  let rawUnattributed = 0;
  let matchedLocal = 0;
  for (const { key, totalPlaced, library, remote } of rows) {
    if (!key || !library || typeof remote !== 'boolean') throw new Error('Missing component key or provenance');
    if (!Number.isSafeInteger(totalPlaced) || totalPlaced < 0) throw new Error('Invalid placement count');
    keys.add(key);
    total += totalPlaced;
    if (library === 'unattributed') {
      rawUnattributed += totalPlaced;
      if (local.has(key)) matchedLocal += totalPlaced;
    }
  }
  return { keys: keys.size, total, rawUnattributed, matchedLocal, unattributed: rawUnattributed - matchedLocal };
}

export function countVariables(variables) {
  let withoutValues = 0;
  let aliasOnly = 0;
  for (const { valuesByMode } of variables) {
    const values = Object.values(valuesByMode ?? {}).filter(value => value != null);
    if (!values.length) withoutValues++;
    else if (values.every(value => value.type === 'VARIABLE_ALIAS')) aliasOnly++;
  }
  return { total: variables.length, withoutValues, aliasOnly };
}

// Recount the observation ledger, not the current dashboard. Ignore hexes in commentary.
export function countBlues(markdown) {
  const section = markdown.split(/^### Blues\s*$/m)[1]?.split(/^#{1,3} /m)[0] ?? '';
  const rendered = new Set();
  const defined = new Set();
  for (const line of section.split('\n')) {
    if (!line.startsWith('|')) continue;
    const [, value, role] = line.split('|');
    const target = role?.includes(':root') ? defined : rendered;
    for (const hex of value.match(/#[0-9a-f]{6}\b/gi) ?? []) target.add(hex.toUpperCase());
  }
  if (!rendered.size || !defined.size) throw new Error('Incomplete Blues table');
  const definedOnly = [...defined].filter(hex => !rendered.has(hex)).sort();
  return { rendered: [...rendered].sort(), definedOnly };
}

export function inventorySummary() {
  const base = new URL('../research/design/2026-12-product-figma-inventory/', import.meta.url);
  const read = path => readFileSync(new URL(path, base), 'utf8');
  const files = ['emails', 'onboarding-dec-2025', 'starter-user-flow', 'v1-dev-indexability', 'v1-dev-reputation'];
  // Brand has a styles export only. Read the exact run inputs, never a partial glob.
  const components = files.flatMap(file => JSON.parse(read(`inventory/${file}.components.json`)));
  const variables = [...files, 'brand'].flatMap(file =>
    JSON.parse(read(`inventory/${file}.styles.json`)).variables.flatMap(group => group.vars));
  return {
    placements: countPlacements(components),
    variables: countVariables(variables),
    blues: countBlues(read('LIVE_COMPARISON.md')),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(inventorySummary(), null, 2));
}
