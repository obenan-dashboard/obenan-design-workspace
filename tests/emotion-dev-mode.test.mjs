import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const dir = new URL('reference/dashboard/emotion-ai/dev-mode/', root);
const read = (file, base = dir) => readFileSync(new URL(file, base), 'utf8');
const inventory = () => JSON.parse(read('inventory.json'));
const dev = id => 'https://www.figma.com/design/ExtibQ2Swr89k1Wh13gKM7/?node-id=' +
  id.replace(':', '-') + '&m=dev';

test('All embedded SVGs in the offline prototype still match the inspected Figma vectors', () => {
  const { embeddedVectors } = inventory();
  const html = read('../Obenan-Emotion-AI-Figma.html');
  const inline = [...html.matchAll(/data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)/g)];
  const hashes = inline.map(m => createHash('sha256').update(Buffer.from(m[1], 'base64')).digest('hex'));
  assert.equal(hashes.length, 28);
  assert.equal(new Set(hashes).size, 27);
  assert.deepEqual(hashes.sort(), embeddedVectors.map(v => v.sha256).sort());
  for (const v of embeddedVectors) assert.match(v.node, /^I?\d+:\d+(;\d+:\d+)*$/);
});

test('PMs and builders can find the handoff and every inspected layer from GitHub', () => {
  for (const file of ['README.md', 'reference/dashboard/emotion-ai/README.md',
    'knowledge/product/EMOTION_AI_VISUAL_REFERENCE.md']) {
    const targets = [...read(file, root).matchAll(/\]\(([^)]+)\)/g)];
    assert.ok(targets.some(m => new URL(m[1], new URL(file, root)).href === new URL('README.md', dir).href), file);
  }
  const doc = read('README.md');
  const { frames, exports, annotations, controls } = inventory();
  for (const node of [...frames, ...exports, ...annotations, ...controls]) {
    assert.ok(doc.includes('(' + dev(node.id) + ')'), node.id);
  }
  assert.equal(annotations.length, 6);
  assert.ok(doc.includes('(inventory.json)') && doc.includes('(icons.md)'));
});

test('Frame dimensions and nested placement totals reconcile with the independent V1 census', () => {
  const section = read('research/design/2026-12-product-figma-inventory/inventory/v1-dev-reputation.md', root)
    .split('\n## Emotion AI\n')[1].split('\n## ')[0];
  const sizes = [...section.matchAll(/\| (\d+:\d+) \| FRAME \| (\d+x\d+) \|/g)].map(m => m.slice(1));
  assert.equal(sizes.length, 23);
  const { frames, components } = inventory();
  assert.deepEqual(frames.map(f => [f.id, f.size]).sort(), sizes.sort());
  assert.equal(components.length, 107);
  assert.equal(new Set(components.map(c => c.id)).size, 107);
  assert.equal(new Set(components.map(c => c.keyGroup)).size, 92);
  assert.equal(components.filter(c => c.kit).length, 32);
  assert.equal(components.filter(c => c.v1).length, 29);
  const totals = new Map(frames.map(f => [f.id, [0, 0]]));
  for (const c of components) {
    assert.ok(c.name && c.sample && Object.keys(c.uses).length, c.id);
    for (const [id, pair] of Object.entries(c.uses)) {
      assert.ok(totals.has(id), id);
      assert.equal(pair.length, 2);
      pair.forEach((v, i) => {
        assert.ok(Number.isInteger(v) && v >= 0);
        totals.get(id)[i] += v;
      });
    }
  }
  for (const f of frames) assert.deepEqual(totals.get(f.id), [f.visible, f.hidden], f.id);
  const sum = key => frames.reduce((n, f) => n + f[key], 0);
  assert.deepEqual([sum('visible'), sum('hidden'), sum('hover')], [2045, 80, 36]);
  assert.equal(sum('placed'), 521);
  assert.match(section, /2,125 all, 521 placed, .*107 distinct main components/);
});

test('Non-icon variants link to their placements and only key-matched definitions', () => {
  const rows = read('components.md').split('\n').filter(line => line.includes('[Inspect]('));
  assert.ok(read('README.md').includes('(components.md)'));
  const { components, file: source } = inventory();
  assert.equal(source, 'ExtibQ2Swr89k1Wh13gKM7');
  const parts = components.filter(c => !c.set?.startsWith('icons/'));
  assert.equal(parts.length, 70);
  assert.equal(rows.length, parts.length);
  for (const c of parts) {
    const matches = rows.filter(line => line.includes('· `' + c.id + '` |'));
    assert.equal(matches.length, 1, c.id);
    const [row] = matches;
    const parent = c.sample.split(';')[0].replace(/^I/, '');
    assert.ok(row.includes('[Inspect](' + dev(parent) + ') · `' + c.sample + '`'), c.id);
    const visible = Object.values(c.uses).reduce((n, pair) => n + pair[0], 0);
    assert.ok(row.includes('| ' + visible + ' |'), c.id);
    if (c.kit || c.v1 || c.source === 'local') {
      const file = c.kit ? '8QpdzNKUeLPAhBzcUkzeuV' : c.v1 ? 'OkXCFToKDIyje58fjdIoXt' : source;
      assert.equal(row.split('https://www.figma.com/').length, 3, c.id);
      assert.ok(row.includes(dev(c.kit || c.v1 || c.id).replace(source, file)), c.id);
    } else {
      assert.equal(row.split('https://www.figma.com/').length, 2, c.id);
      assert.ok(row.includes(c.source), c.id);
    }
  }
});

test('Each icon has a traceable source; third-party marks stay out of the reusable SVGs', () => {
  const icons = inventory().components.filter(c => c.set?.startsWith('icons/'));
  const catalog = read('icons.md');
  assert.equal(icons.length, 37);
  const paths = new Set();
  for (const c of icons) {
    const rows = catalog.split('\n').filter(line => line.includes('· `' + c.id + '` |'));
    assert.equal(rows.length, 1, c.id);
    const [row] = rows;
    const parent = c.sample.split(';')[0].replace(/^I/, '');
    assert.ok(row.includes('[Open](' + dev(parent) + ') · `' + c.sample + '`'), c.id);
    if (c.kit) assert.ok(row.includes('?node-id=' + c.kit.replace(':', '-') + '&m=dev)'), c.id);
    if (c.set === 'icons/brands') {
      assert.equal(c.svg, undefined);
      assert.doesNotMatch(row, /\.svg/);
      continue;
    }
    assert.match(c.svg, /^(?:icons\/|\.\.\/)[a-z0-9-]+\.svg$/);
    assert.ok(row.includes('[SVG](' + c.svg + ')') && row.includes('src="' + c.svg + '"'), c.svg);
    const svg = read(c.svg);
    assert.match(svg, /^<svg [^>]*viewBox=/);
    assert.doesNotMatch(svg, /<\s*(?:script|foreignObject|image|use|style)\b|\bon\w+\s*=|href\s*=|url\((?!#)/i);
    paths.add(c.svg);
  }
  assert.equal(paths.size, 30);
  assert.deepEqual(readdirSync(new URL('icons/', dir)).sort(),
    [...paths].filter(p => p.startsWith('icons/')).map(p => p.slice(6)).sort());
});

test('The 14 local source renders use export bounds, not layout bounds or PM screenshots', () => {
  const { exports } = inventory();
  const review = read('../README.md').split('\n');
  assert.equal(exports.length, 14);
  assert.equal(new Set(exports.map(e => e.id)).size, 14);
  assert.equal(new Set(exports.map(e => e.file)).size, 14);
  for (const e of exports) {
    assert.match(e.file, /^\.\.\/(?:figma-[a-z-]+|rating|keywords)\.png$/);
    const row = review.find(line => line.includes('(' + e.file.slice(3) + ')'));
    const source = row?.split('(' + e.file.slice(3) + ')')[1]?.match(/\?node-id=([\d-]+)/);
    assert.equal(source?.[1], e.id.replace(':', '-'), e.file);
    const bytes = readFileSync(new URL(e.file, dir));
    assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
    assert.equal(bytes.readUInt32BE(16) + 'x' + bytes.readUInt32BE(20), e.pixels, e.file);
  }
  const trend = exports.find(e => e.id === '22098:57649');
  assert.equal(trend.size, '1280x486');
  assert.equal(trend.pixels, '1297x496');
  assert.doesNotMatch(read('inventory.json'), /https?:|\/Users\/|[\w.-]+@[\w.-]+\.[a-z]+|\.vercel\./i);
});
