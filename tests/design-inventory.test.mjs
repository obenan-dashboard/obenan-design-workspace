import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countPlacements, countVariables, countBlues, inventorySummary } from '../scripts/summarize-design-inventory.mjs';

test('credit a published key across files, not other keys with the same name', () => {
  const instance = { name: 'tag', remote: true, library: 'unattributed', key: 'a', totalPlaced: 5 };
  const rows = [
    instance,
    { ...instance, key: 'b', totalPlaced: 8 },
    { ...instance, key: 'b', totalPlaced: 2 },
    { ...instance, remote: false, library: 'local', totalPlaced: 1 },
  ];
  assert.deepEqual(countPlacements(rows), {
    keys: 2, total: 16, rawUnattributed: 15, matchedLocal: 5, unattributed: 10,
  });
  assert.throws(() => countPlacements([{ ...instance, key: '' }]), /key/i);
  assert.throws(() => countPlacements([{ ...instance, totalPlaced: -2 }]), /count/i);
});

test('missing captures are not zero, false or unresolved aliases', () => {
  const values = [null, {}, { a: null }, { a: 0 }, { a: false }, { a: { type: 'VARIABLE_ALIAS' } }];
  assert.deepEqual(countVariables(values.map(valuesByMode => ({ valuesByMode }))), {
    total: 6, withoutValues: 3, aliasOnly: 1,
  });
});

test('count distinct hexes rather than table rows and exclude defined-only entries', () => {
  const table = [
    '### Blues', '', '| Value | Where live | Reference |', '|---|---|---|',
    '| #abcdef, #112233 | Chart | #888888 |', '| #ABCDEF | Link | theme |',
    '| #123456 | :root only | Other |', '', '### Greens', '| #123abc | Badge | Other |',
  ].join('\n');
  assert.deepEqual(countBlues(table), {
    rendered: ['#112233', '#ABCDEF'], definedOnly: ['#123456'],
  });
  assert.throws(() => countBlues('No table'), /blues/i);
});

test('December snapshot reconciles to the inventory and the dated render table', () => {
  assert.deepEqual(inventorySummary(), {
    placements: { keys: 257, total: 67038, rawUnattributed: 55209, matchedLocal: 312, unattributed: 54897 },
    variables: { total: 90, withoutValues: 89, aliasOnly: 1 },
    blues: {
      rendered: ['#2563EB', '#2F6FDE', '#3B82F6', '#4470DC', '#5788FC', '#598AFF'],
      definedOnly: ['#0066FF'],
    },
  });
});
