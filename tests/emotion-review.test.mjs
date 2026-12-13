import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const dir = new URL('reference/dashboard/emotion-ai/', root);
const read = (file, base = dir) => readFileSync(new URL(file, base), 'utf8');
const links = (page, base) => [...read(page, base).matchAll(/\]\(([^)]+)\)/g)]
  .map(([, target]) => new URL(target, new URL(page, base)).href);

test('A reviewer reaches the same comparison and local files from the workspace and the screen brief', () => {
  for (const page of ['README.md', 'LIBRARY_MAP.md', 'knowledge/product/EMOTION_AI_VISUAL_REFERENCE.md']) {
    assert.ok(links(page, root).includes(new URL('README.md', dir).href), page);
  }
  const targets = links('README.md', dir);
  for (const file of ['Obenan-Emotion-AI-Figma.html', 'Emotion-AI-Rating-Before-After.png',
    'comparison-375.png', 'comparison-1440.png', 'figma-desktop.png', 'figma-phone.png']) {
    assert.ok(targets.includes(new URL(file, dir).href), file);
    assert.ok(readFileSync(new URL(file, dir)).length > 0);
  }
});

test('The review links all inventoried Emotion AI frames and the eleven populated widgets', () => {
  const inventory = read('research/design/2026-12-product-figma-inventory/inventory/v1-dev-reputation.md', root);
  const section = inventory.split('\n## Emotion AI\n')[1].split('\n## ')[0];
  const frames = [...section.matchAll(/\| (\d+):(\d+) \| FRAME \|/g)].map(m => m[1] + '-' + m[2]);
  assert.ok(frames.length >= 23);
  const sources = links('README.md', dir);
  const widgets = [57649,57652,57653,57654,57657,57658,57659,57660,57661,57662,57679];
  for (const id of [...frames, ...widgets.map(n => '22098-' + n)]) {
    assert.ok(sources.includes('https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=' + id), id);
  }
});

// Run the repository fixture's standalone data module only. No DOM, app, package or account.
function model() {
  const html = read('Obenan-Emotion-AI-Figma.html');
  const source = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(source);
  const context = {};
  runInNewContext(source, context, { timeout: 5000 });
  return context.EAI;
}

test('Both rating columns, signed change, counts and missing history agree with the demo reviews', () => {
  const demo = model();
  const state = { locs: demo.LOCATIONS.map(site => site.id), period: 'last365Days',
    langs: [], sentiments: [], platforms: [], out: 'en' };
  const full = demo.compute(state);
  assert.equal(full.ranking.length, 100);
  assert.equal(full.cur.length, 6774);
  assert.equal(full.rating.toFixed(2), '3.86');
  const row = name => full.ranking.find(r => demo.LOC[r.loc].name.endsWith(name));
  for (const [name, before, now, delta, count] of [
    ['Seetor Leipzig', '4.30', '4.44', 0.14, 34],
    ['Westpark München', '4.08', '4.49', 0.41, 57],
    ['Westpark Dortmund', '4.44', '4.40', -0.04, 35],
  ]) {
    const r = row(name);
    assert.deepEqual([r.priorRating.toFixed(2), r.rating.toFixed(2), r.delta, r.count],
      [before, now, delta, count], name);
  }
  assert.ok(full.ranking.some(r => r.delta === 0 && r.prior > 0));
  const filtered = demo.compute({ ...state, period: 'lastMonth', sentiments: ['Positive'] });
  const missing = filtered.ranking.filter(r => r.prior === 0);
  assert.ok(missing.length > 0);
  assert.ok(missing.every(r => r.priorRating === null && r.delta === null && r.count > 0));
  const single = demo.compute({ ...state, locs: [row('Seetor Leipzig').loc] });
  assert.equal(single.ranking, null);
  assert.equal(single.cur.length, 34);
  assert.equal(single.trend.reduce((n, m) => n + m.count, 0), 34);
});

test('A half-hundredth rating cannot turn a small change into a directional alert', () => {
  const demo = model();
  const half = demo.compute({ locs: demo.LOCATIONS.map(site => site.id), period: 'last6Months',
    langs: [], sentiments: [], platforms: [], out: 'en' });
  const branch = half.ranking.find(r => demo.LOC[r.loc].name.endsWith('Westpark Köln'));
  assert.equal(branch.priorRating, 169 / 40);
  assert.equal(demo.ratingText(branch.priorRating), '4.23');
  assert.equal(branch.delta, 0.14); // 4.37 − 4.23, not 4.37 − 4.22
});

test('A month without reviews is a gap, never a zero-star month or an inferred point', () => {
  const demo = model();
  const site = demo.LOCATIONS.find(s => s.name.endsWith('Seetor Leipzig'));
  const { trend } = demo.compute({ locs: [site.id], period: 'last365Days',
    langs: [], sentiments: [], platforms: ['Tripadvisor'], out: 'en' });
  const values = month => {
    const r = trend.find(m => m.month === month);
    return [r.count, r.rating, r.priorCount, r.priorRating];
  };
  assert.deepEqual(values('2026-01'), [0, null, 0, null]);
  assert.deepEqual(values('2026-02'), [2, 4, 0, null]);
  assert.deepEqual(values('2026-03'), [0, null, 3, 14 / 3]);
  assert.deepEqual(Array.from(trend.filter(m => m.partial), m => m.month), ['2025-12', '2026-12']);
});
