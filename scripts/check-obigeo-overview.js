// English, populated, module-only Overview with all three question groups.
// Run only on a trusted local fixture. No clicks, writes, requests or page text in output.
(() => {
  if (location.protocol !== "file:" &&
      !(["http:", "https:"].includes(location.protocol) &&
        ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname))) {
    throw new Error("Local fixtures only");
  }
  const visible = (root, selector) => [...root.querySelectorAll(selector)].filter(
    el => el.getClientRects().length && getComputedStyle(el).visibility === "visible"
  );
  const normalize = value => (value ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  const label = el => normalize(el.innerText);
  const tabs = ["overview", "competitors", "agent traffic", "published facts", "improve facts"];
  const headings = visible(document, "h1");
  const menus = visible(document, "nav, [role=navigation], [role=tablist]")
    .map(menu => visible(menu, "a, button, [role=tab]").filter(item =>
      item.closest("nav, [role=navigation], [role=tablist]") === menu))
    .filter(items => items.some(item => label(item) === "overview"));
  const items = menus[0] ?? [];
  const selected = items.filter(item =>
    item.matches(`[aria-current]:not([aria-current="false"]):not([aria-current=""]), [aria-selected="true"]`));
  const sections = visible(document, "h2, h3, [role=heading]")
    .filter(el => label(el) === "what ai says about you");
  const tables = visible(document, "table").filter(table => {
    const groups = visible(table, "tbody");
    const lenses = ["discoverability", "indexability", "reputation"];
    return groups.length === lenses.length && groups.every((group, i) => {
      const rows = visible(group, "tr");
      return normalize(group.getAttribute("aria-label")) === lenses[i] &&
        rows.length > 0 && rows.every(row =>
          visible(row, "th[scope=row]").length === 1 && visible(row, "td").length >= 2);
    });
  });
  const precedes = (a, b) => !!(a && b && (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING));
  return {
    width: innerWidth,
    title: headings.length === 1 && label(headings[0]) === "obigeo",
    destinations: menus.length === 1 && items.length === tabs.length &&
      items.every((item, i) => label(item) === tabs[i]),
    activeOverview: selected.length === 1 && label(selected[0]) === "overview",
    readingOrder: sections.length === 1 && precedes(headings[0], items[0]) &&
      precedes(items.at(-1), sections[0]) && precedes(sections[0], tables[0]),
    groupedTable: tables.length === 1 && visible(tables[0], "thead th[scope=col]").length >= 3,
    fitsPage: document.documentElement.scrollWidth <= document.documentElement.clientWidth
  };
})();
