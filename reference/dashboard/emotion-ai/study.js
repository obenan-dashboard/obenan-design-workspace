/* global demoPortfolio */
'use strict';
const byId = id => document.getElementById(id);
const scopes = document.querySelectorAll('[data-size]');
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
let sites = [];
let current = 0;

function change(site) {
  const [before, after] = site.months.slice(-2);
  if (!before.count || !after.count) return '—';
  const difference = Number((after.sum / after.count - before.sum / before.count).toFixed(2));
  if (difference === 0) return 'Same';
  const up = difference > 0;
  return '<span class="change ' + (up ? 'positive' : 'negative') + '"><img src="' +
    (up ? 'increase' : 'decrease') + '.svg" alt="">' +
    (up ? '+' : '−') + Math.abs(difference).toFixed(2) + '</span>';
}

function showPage(index) {
  const { rows, pages, current: shown } = demoPortfolio.page(sites, byId('query').value, index);
  current = shown;
  byId('results').innerHTML = rows.map(site =>
    '<tr><th scope="row">Location ' + site.id + '</th><td>' + site.count +
    '</td><td>' + (site.rating === null ? '—' : site.rating.toFixed(2)) +
    '</td><td>' + change(site) + '</td></tr>').join('');
  byId('status').textContent = pages ? 'Page ' + (shown + 1) + ' of ' + pages : 'No matches';
  byId('prev').disabled = shown === 0;
  byId('next').disabled = shown + 1 >= pages;
}

function select(size) {
  const data = demoPortfolio.portfolio(size);
  sites = data.sites;
  scopes.forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.size) === size));
  byId('query').value = '';
  byId('summary').textContent = 'January to June · ' + size + ' fictional ' +
    (size === 1 ? 'location' : 'locations') + ' · ' + sites.reduce((sum, s) => sum + s.count, 0) + ' reviews';
  byId('trend').innerHTML = data.months.map((month, i) =>
    '<div class="period"><span class="meta">' + labels[i] + '</span><div class="segments">' +
    (month.rating === null ? '' : '<i class="segment neutral" style="width:' + month.rating * 20 + '%"></i>') +
    '</div><strong>' + (month.rating === null ? '—' : month.rating.toFixed(2)) + '</strong></div>').join('');
  showPage(0);
}
scopes.forEach(button => button.addEventListener('click', () => select(Number(button.dataset.size))));
byId('query').addEventListener('input', () => showPage(0));
byId('prev').addEventListener('click', () => showPage(current - 1));
byId('next').addEventListener('click', () => showPage(current + 1));
select(100);
