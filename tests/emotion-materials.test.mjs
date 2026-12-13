import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url);
const assets = new URL('reference/dashboard/emotion-ai/', root);
const read = (file, base = root) => readFileSync(new URL(file, base), 'utf8');
const model = () => createRequire(import.meta.url)('../reference/dashboard/emotion-ai/portfolio.js');

test('An agent gets the right screen state and locally resolvable materials', () => {
  const product = new URL('knowledge/product/', root);
  for (const page of ['README.md','START_HERE.md','knowledge/product/DASHBOARD_PLAYBOOK.md']) {
    const links = Array.from(read(page).matchAll(/\]\(([^)]+)\)/g), m => new URL(m[1], new URL(page, root)).href);
    for (const file of ['DASHBOARD_MODULES.md', 'EMOTION_AI_VISUAL_REFERENCE.md']) {
      assert.ok(links.includes(new URL(file, product).href), page + ': ' + file);
    }
  }
  for (const [file, width, height] of [['keywords.png',1288,458], ['rating.png',1288,510]]) {
    const img = readFileSync(new URL(file, assets));
    assert.deepEqual([img.readUInt32BE(16),img.readUInt32BE(20)], [width,height]);
  }
  for (const name of ['help','refresh','increase','decrease']) {
    const svg = read(name + '.svg', assets);
    assert.match(svg, /<svg\b/);
    assert.doesNotMatch(svg, /<script|\bon\w+\s*=|<foreignObject|href\s*=/i);
  }
  const html = read('index.html', assets);
  for (const [,file] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    assert.ok(new URL(file, assets).href.startsWith(assets.href));
    assert.ok(read(file, assets).length > 0);
  }
});

test('The portfolio weights by review count, never by branch; a missing rating is not zero', () => {
  const {combine} = model();
  assert.deepEqual(combine([{sum:5,count:1},{sum:9,count:9},{sum:0,count:0}]),{count:10,rating:1.4});
  assert.deepEqual(combine([]), {count:0,rating:null});
  assert.deepEqual(combine([{count:0,sum:0}]),{count:0,rating:null});
});

test('One, three and 100 sites keep the same number of month buckets and bounded pages', () => {
  const {portfolio, page} = model();
  for (const count of [1,3,100]) {
    const {months,sites} = portfolio(count);
    assert.equal(sites.length, count);
    assert.equal(months.length, 6);
    assert.equal(new Set(sites.map(s => s.id)).size, count);
    let visible = [];
    for (let i=0; i<Math.ceil(count/6); i++) {
      const current = page(sites, '', i);
      assert.ok(current.rows.length <= 6);
      visible.push(...current.rows);
    }
    assert.deepEqual(visible, sites);
    assert.equal(page(sites, 'xxx', 9).rows.length, 0);
    assert.equal(page(sites, sites.at(-1).id, 12).rows[0].id, sites.at(-1).id);
    assert.equal(months.reduce((n,m)=>n+m.count,0), sites.reduce((n,s)=>n+s.count,0));
  }
});

test('Opening a branch gives the reviews behind every month and matching service sentiments', () => {
  const {portfolio, detail} = model();
  const {sites, months} = portfolio(100);
  const all = detail(sites);
  assert.deepEqual(all.months, months);
  assert.equal(all.keywords.reduce((n,k) => n+k,0), all.count);
  for (const site of sites) {
    const report = detail([site]);
    assert.equal(report.count, site.count);
    for (const [i,month] of site.months.entries()) {
      assert.equal(month.reviews.length, report.months[i].count);
      assert.equal(month.reviews.reduce((n, review) => n + review.stars, 0), month.sum);
      assert.ok(month.reviews.every(review => review.stars >= 1 && review.stars <= 5));
    }
  }
});
