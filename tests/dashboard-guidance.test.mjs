import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Dashboard handoffs all route to the same build and review instructions', () => {
  const starts = [
    'AGENTS.md', 'CLAUDE.md', 'templates/AGENT_ROTATION_PROMPT.md',
    'README.md', 'START_HERE.md', 'LIBRARY_MAP.md',
    'knowledge/README.md', 'knowledge/TASK_ROUTER.md', 'knowledge/product/README.md',
  ];
  const target = new URL('../knowledge/product/DASHBOARD_PLAYBOOK.md', import.meta.url);
  const missing = starts.filter(path => {
    const source = new URL('../' + path, import.meta.url);
    const links = read(path).matchAll(/\]\(([^)\s]*DASHBOARD_PLAYBOOK\.md)\)/g);
    return !Array.from(links).some(([, href]) => new URL(href, source).href === target.href);
  });
  assert.deepEqual(missing, []);
  assert.match(read('knowledge/product/DASHBOARD_PLAYBOOK.md'), /\]\(OBIGEO_SCREEN_REFERENCE\.md\)/);
});

test('OmniPulse routes lead to dated, distinct score, cover and dashboard captures', () => {
  const path = 'knowledge/product/OMNIPULSE_VISUAL_REFERENCE.md';
  const target = new URL('../' + path, import.meta.url);
  for (const start of ['README.md', 'START_HERE.md', 'knowledge/product/DASHBOARD_PLAYBOOK.md']) {
    const source = new URL('../' + start, import.meta.url);
    const links = read(start).matchAll(/\]\(([^)\s]*OMNIPULSE_VISUAL_REFERENCE\.md)\)/g);
    assert.ok(Array.from(links).some(([, href]) => new URL(href, source).href === target.href), start);
  }
  const guide = read(path);
  const entry = JSON.parse(read('evidence-freshness.json')).files.find(file => file.path === path);
  assert.ok(entry && guide.includes(entry.sourceRevision));
  const inventory = 'research/design/2026-12-product-figma-inventory/';
  const catalogue = read(inventory + 'inventory/onboarding-dec-2025.md');
  for (const [node, file] of [
    ['2597:55552', 'dev-ready-jan-2025--desktop-score-page-template.png'],
    ['2597:56390', 'dev-ready-jan-2025--overview.png'],
    ['8405:23408', 'revised-flow-jan-2026--dashboard.png'],
  ]) {
    const image = 'screens/onboarding-dec-2025/' + file;
    const caption = catalogue.split('(node ' + node + ')')[1]?.trimStart().split('\n')[0];
    assert.ok(caption?.endsWith('](../' + image + ')'), node);
    const link = '](../../' + inventory + image + ')';
    assert.ok(guide.split('\n').some(line => line.includes(node) && line.includes(link)), node);
  }
});

test('ObiGEO has a dated evidence boundary and a reproducible offline check', () => {
  const path = 'knowledge/product/OBIGEO_SCREEN_REFERENCE.md';
  const guide = read(path);
  const entry = JSON.parse(read('evidence-freshness.json')).files.find(file => file.path === path);
  assert.ok(entry);
  for (const field of ['observedThrough', 'sourceRevision', 'reverifyAfter']) {
    assert.ok(entry[field] && guide.includes(entry[field]), field);
  }
  assert.match(guide, /Screen-wide designer approval: not confirmed/);
  assert.match(guide, /\]\(\.\.\/\.\.\/scripts\/check-obigeo-overview\.js\)/);
});

const probe = read('scripts/check-obigeo-overview.js');

test('Overview probe refuses nonlocal pages before inspecting the DOM', () => {
  for (const url of ['https://example.org', 'https://localhost.example.org', 'https://127.0.0.1.example.org', 'ftp://localhost']) {
    assert.throws(() => runInNewContext(probe, { location: new URL(url) }), /Local fixtures only/);
  }
});

test('An overflowing empty page cannot pass on any supported local origin', () => {
  for (const url of ['file:///demo.html', 'http://localhost:3000', 'http://127.0.0.1', 'https://[::1]']) {
    const result = runInNewContext(probe, {
      location: new URL(url),
      innerWidth: 375,
      document: {
        documentElement: { scrollWidth: 800, clientWidth: 375 },
        querySelectorAll: () => [],
      },
    });
    assert.deepEqual({ ...result }, {
      width: 375, title: false, destinations: false, activeOverview: false,
      readingOrder: false, groupedTable: false, fitsPage: false,
    });
  }
});

test('An accessible name cannot hide the wrong visible module title', () => {
  const heading = {
    innerText: 'Sample Bakery',
    getAttribute: name => name === 'aria-label' ? 'ObiGEO' : null,
    getClientRects: () => [{ width: 400, height: 48 }],
  };
  const checkTitle = () => runInNewContext(probe, {
    location: new URL('http://localhost'),
    innerWidth: 768,
    document: {
      documentElement: { scrollWidth: 768, clientWidth: 768 },
      querySelectorAll: selector => selector === 'h1' ? [heading] : [],
    },
    getComputedStyle: () => ({ visibility: 'visible' }),
  }).title;
  assert.equal(checkTitle(), false);
  heading.innerText = 'ObiGEO';
  assert.equal(checkTitle(), true);
});

test('All three question groups require nonempty, complete visible rows', () => {
  const node = (parts = {}) => ({
    getClientRects: () => [{}],
    querySelectorAll: selector => parts[selector] || [],
  });
  const complete = node({ 'th[scope=row]': [node()], td: [node(), node()] });
  function check(rows) {
    const groups = ['discoverability', 'indexability', 'reputation'].map((name, i) => ({
      ...node({ tr: i === 1 ? rows : [complete] }),
      getAttribute: key => key === 'aria-label' ? name : null,
    }));
    const table = node({ tbody: groups, 'thead th[scope=col]': [node(), node(), node()] });
    return runInNewContext(probe, {
      location: new URL('file:///test.html'), innerWidth: 768,
      getComputedStyle: () => ({ visibility: 'visible' }),
      document: { ...node({table:[table]}), documentElement: { scrollWidth:768, clientWidth:768 } },
    }).groupedTable;
  }
  assert.equal(check([complete, complete]), true);
  assert.equal(check([]), false);
  assert.equal(check([complete, node()]), false);
});
