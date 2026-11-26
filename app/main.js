// Router and interactions. Hash routes — every page is reached by a link:
//   #/            Beranda
//   #/ekonomi     Ekonomi
//   #/penduduk    Penduduk & Sosial
//   #/provinsi    Provinsi (searchable, sortable table)
//   #/bandingkan  Bandingkan (two regions + one indicator over time)
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { GDP, INFLATION, POVERTY, HDI, UNEMPLOYMENT, COMPARE_ENTITIES, shareOfNational, formatId, formatDecimal } from './data.js';
import { home, economy, people, provinces, compare, missing } from './views.js';
import { lineChart, barChart } from './charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-route]')];

const INDICATORS = {
  growth: {
    label: 'Pertumbuhan PDB 2020–2025',
    points: GDP.map((g) => ({ label: String(g.year), value: g.growth })),
    opts: { color: '#0e7c6b', unit: '%', baseline: true },
    source: 'BPS',
  },
  inflation: {
    label: 'Inflasi tahunan 2020–2024',
    points: INFLATION.map((i) => ({ label: String(i.year), value: i.value })),
    opts: { color: '#b7791f', unit: '%' },
    source: 'BPS',
  },
  poverty: {
    label: 'Tingkat kemiskinan 2021–2026',
    points: POVERTY.map((p) => ({ label: p.label, value: p.value })),
    opts: { color: '#c8102e', unit: '%' },
    source: 'BPS',
  },
  hdi: {
    label: 'IPM 2020–2025',
    points: HDI.map((h) => ({ label: String(h.year), value: h.value })),
    opts: { color: '#0e7c6b' },
    source: 'BPS',
  },
  unemployment: {
    label: 'Tingkat pengangguran terbuka',
    points: UNEMPLOYMENT.map((u) => ({ label: u.label, value: u.value })),
    opts: { color: '#c8102e', unit: '%' },
    source: 'BPS',
  },
};

function renderCompare() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  const result = document.getElementById('cmp-result');
  const chart = document.getElementById('cmp-chart');
  if (!a || !b) return;
  const ea = COMPARE_ENTITIES.find((e) => e.name === a.value) ?? COMPARE_ENTITIES[0];
  const eb = COMPARE_ENTITIES.find((e) => e.name === b.value) ?? COMPARE_ENTITIES[1];
  const card = (e) => `<div class="card"><div class="card-value">${formatId(e.population)}</div>
    <div class="card-label">${e.name}</div>
    <div class="card-source">${formatDecimal(shareOfNational(e.population))}% dari penduduk Indonesia</div></div>`;
  result.innerHTML = card(ea) + card(eb);
  chart.innerHTML = barChart(
    [
      { label: ea.name, value: ea.population, display: formatId(ea.population) },
      { label: eb.name, value: eb.population, display: formatId(eb.population) },
    ],
    { label: 'Populasi dua wilayah, jiwa', color: '#1b2a4a', labelWidth: 140 },
  );
}

function renderIndicator() {
  const select = document.getElementById('ind-select');
  const chart = document.getElementById('ind-chart');
  const source = document.getElementById('ind-source');
  if (!select || !chart) return;
  const ind = INDICATORS[select.value] ?? INDICATORS.growth;
  chart.innerHTML = lineChart(ind.points, { ...ind.opts, label: ind.label });
  if (source) source.textContent = `Sumber: ${ind.source}`;
}

function bindProvinces() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const table = document.getElementById('prov-table');
  const count = document.getElementById('prov-count');
  if (!table) return;
  const rows = [...table.querySelectorAll('tbody tr')];
  const apply = () => {
    const q = (search?.value ?? '').trim().toLowerCase();
    const mode = sort?.value ?? 'pop-desc';
    const visible = rows.filter((r) => !q || r.cells[0].textContent.toLowerCase().includes(q));
    visible.sort((x, y) => {
      if (mode === 'pop-asc') return Number(x.cells[1].dataset.sort) - Number(y.cells[1].dataset.sort);
      if (mode === 'name-asc') return x.cells[0].textContent.localeCompare(y.cells[0].textContent, 'id');
      if (mode === 'name-desc') return y.cells[0].textContent.localeCompare(x.cells[0].textContent, 'id');
      return Number(y.cells[1].dataset.sort) - Number(x.cells[1].dataset.sort);
    });
    const body = table.querySelector('tbody');
    body.replaceChildren(...visible);
    if (count) count.textContent = `${visible.length} provinsi ditampilkan.`;
  };
  search?.addEventListener('input', apply);
  sort?.addEventListener('change', apply);
}

function bindCompare() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  const select = document.getElementById('ind-select');
  if (a && b) {
    a.value = 'Jawa Barat';
    b.value = 'DKI Jakarta';
    a.addEventListener('change', renderCompare);
    b.addEventListener('change', renderCompare);
    renderCompare();
  }
  if (select) {
    select.addEventListener('change', renderIndicator);
    renderIndicator();
  }
}

const ROUTES = {
  '/': home,
  '/ekonomi': economy,
  '/penduduk': people,
  '/provinsi': provinces,
  '/bandingkan': compare,
};

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const page = ROUTES[path] ?? missing;
  app.innerHTML = page();
  const heading = app.querySelector('h1')?.textContent?.trim() ?? 'Statistik Indonesia';
  document.title = `${heading} | Statistik Indonesia`;
  navLinks.forEach((link) => link.classList.toggle('active', link.dataset.route === path));
  if (path === '/provinsi') bindProvinces();
  if (path === '/bandingkan') bindCompare();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
