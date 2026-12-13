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
        const reviews = Array.from({length: count}, (_, k) => {
          const bucket = (i * 13 + j * 19 + k * 7) % 20;
          const stars = bucket < (i + j) % 6 ? 2 : bucket < 7 ? 3 : bucket < 12 ? 4 : 5;
          return {stars, sentiment: stars > 3 ? 0 : stars < 3 ? 1 : 2};
        });
        return { count, sum: reviews.reduce((n, r) => n + r.stars, 0), reviews };
      });
      return { id: String(i + 1).padStart(3, '0'), months, ...combine(months) };
    });
    return { sites, ...detail(sites) };
  }

  function detail(sites) {
    const months = Array.from({ length: 6 }, (_, j) => combine(sites.map(s => s.months[j])));
    const keywords = [0,0,0];
    for (const site of sites) for (const month of site.months) {
      for (const review of month.reviews) keywords[review.sentiment]++;
    }
    return {months, keywords, count: months.reduce((n, m) => n + m.count, 0)};
  }

  function page(sites, query, index) {
    const matches = sites.filter(s => ('location ' + s.id).includes(query.trim().toLowerCase()));
    const pages = Math.ceil(matches.length / 6);
    const current = Math.max(0, Math.min(index, pages - 1));
    return { rows: matches.slice(current * 6, current * 6 + 6), current, pages };
  }
  return { combine, portfolio, page, detail };
})();
if (typeof module !== 'undefined') module.exports = demoPortfolio;
