// Standalone design fixture. No application data, calls or package dependencies.
'use strict';
const demoPortfolio = (() => {
  function combine(parts) {
    const count = parts.reduce((n, p) => n + p.count, 0);
    const sum = parts.reduce((n, p) => n + p.sum, 0);
    return { count, rating: count ? sum / count : null };
  }

  function portfolio(size) {
    const sites = Array.from({ length: size }, (_, i) => {
      const months = Array.from({ length: 6 }, (_, j) => {
        const count = (i * 11 + j * 7 + 4) % 31;
        const stars = 2.8 + ((i * 7 + j * 3) % 22) / 10;
        return { count, sum: Math.round(count * stars) };
      });
      return { id: String(i + 1).padStart(3, '0'), months, ...combine(months) };
    });
    const months = Array.from({ length: 6 }, (_, j) => combine(sites.map(s => s.months[j])));
    return { sites, months };
  }

  function page(sites, query, index) {
    const matches = sites.filter(s => ('location ' + s.id).includes(query.trim().toLowerCase()));
    const pages = Math.ceil(matches.length / 6);
    const current = Math.max(0, Math.min(index, pages - 1));
    return { rows: matches.slice(current * 6, current * 6 + 6), current, pages };
  }
  return { combine, portfolio, page };
})();
if (typeof module !== 'undefined') module.exports = demoPortfolio;
