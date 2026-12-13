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
    '<tr><th scope="row"><button class="branch" data-branch="' + site.id + '">Location ' + site.id + '</button></th><td>' + site.count +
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
  const max = Math.max(1,...data.months.map(m => m.count));
  const names = ['positive','negative','neutral'];
  byId('counts').textContent = data.keywords.map((count,i) => count + ' ' + names[i]).join(' · ');
  byId('sentiment').innerHTML = data.keywords.map((count,i) => count ?
    '<i class="segment ' + names[i] + '" style="--count:' + count + '"></i>' : '').join('');
  byId('trend').innerHTML = data.months.map((month, i) =>
    '<div class="period"><span class="meta">' + labels[i] + '</span><div class="segments">' +
    (month.rating === null ? '' : '<i class="segment neutral" style="width:' + month.rating * 20 + '%"></i>') +
    '</div><strong>' + (month.rating === null ? '—' : month.rating.toFixed(2)) + '</strong>' +
    '<div class="segments"><i class="segment volume" style="width:' + month.count * 100 / max + '%"></i></div>' +
    '<span class="label" style="text-align:right">' + month.count + '</span></div>').join('');
  showPage(0);
}
scopes.forEach(button => button.addEventListener('click', () => select(Number(button.dataset.size))));
byId('query').addEventListener('input', () => showPage(0));
byId('prev').addEventListener('click', () => showPage(current - 1));
byId('next').addEventListener('click', () => showPage(current + 1));
byId('results').addEventListener('click', event => {
  const site = sites.find(s => s.id === event.target.dataset.branch);
  if (!site) return;
  const comments = ['Quick and friendly service.', 'Service was slow.', 'Service was fine.'];
  byId('name').textContent = 'Location ' + site.id + ' · ' + site.count + ' reviews';
  byId('evidence').innerHTML = site.months.map((month, i) =>
    '<details><summary>' + labels[i] + ' · ' + month.count + ' reviews · ' +
    (month.count ? (month.sum / month.count).toFixed(2) + ' stars' : 'No rating') +
    '</summary>' + month.reviews.map(r => '<article>' + r.stars + '/5 · ' +
    comments[r.sentiment] + '</article>').join('') + '</details>').join('');
  byId('detail').showModal();
});
byId('close').addEventListener('click', () => byId('detail').close());
select(100);
