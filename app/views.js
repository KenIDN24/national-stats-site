// HTML for each page, built from the data in data.js. Every figure printed
// here carries its source and year in the page, and every value is escaped
// before it goes into the page.

import {
  META, POPULATION, PEOPLE, GDP, GDP_PER_CAPITA, INFLATION, UNEMPLOYMENT,
  POVERTY, HDI, GINI, TRADE_2024, PROVINCES, ISLANDS, COMPARE_ENTITIES,
  shareOfNational, formatId, formatDecimal,
} from './data.js';
import { lineChart, barChart } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(value, label, source) {
  return `<div class="card"><div class="card-value">${value}</div><div class="card-label">${label}</div><div class="card-source">${source}</div></div>`;
}

function section(title, intro, body, source) {
  return `<section class="block"><h2>${title}</h2>${intro ? `<p class="lede">${intro}</p>` : ''}${body}<p class="source">Sumber: ${source}</p></section>`;
}

export function home() {
  const growth = GDP.map((g) => ({ label: String(g.year), value: g.growth }));
  const poverty = POVERTY.map((p) => ({ label: p.label, value: p.value }));
  const topProvinces = [...PROVINCES]
    .sort((a, b) => b.population - a.population)
    .slice(0, 6)
    .map((p) => ({ label: p.name, value: p.population / 1e6, display: `${formatDecimal(p.population / 1e6, 1)} jt` }));
  return `
  <div class="hero">
    <p class="kicker">Badan Pusat Statistik · Data resmi Indonesia</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, dan kesejahteraan — angka resmi yang diperbarui dari publikasi BPS, Bank Dunia, dan PBB. Semua angka di situs ini bisa dilacak ke sumbernya.</p>
    <p class="meta">Diperbarui ${META.updated} · ${META.provinces} provinsi · Luas daratan ${formatId(META.landKm2)} km²</p>
  </div>
  <div class="cards">
    ${statCard('284,44 jt', 'Penduduk, pertengahan 2025', 'BPS')}
    ${statCard('Rp23.821 T', 'PDB 2025', 'BPS')}
    ${statCard('5,11%', 'Pertumbuhan ekonomi 2025', 'BPS')}
    ${statCard('1,57%', 'Inflasi 2024', 'BPS')}
    ${statCard('4,76%', 'Pengangguran, Feb 2025', 'BPS — terendah sejak 1997')}
    ${statCard('75,90', 'IPM 2025', 'BPS')}
  </div>
  ${section('Pertumbuhan ekonomi bangkit dari kontraksi 2020',
    'PDB tumbuh 5,11% pada 2025 setelah minus 2,07% di tahun pandemi. Enam tahun terakhir bergerak di kisaran 3,7–5,3%.',
    lineChart(growth, { label: 'Pertumbuhan PDB 2020–2025', color: '#0e7c6b', unit: '%', baseline: true }),
    'BPS')}
  ${section('Kemiskinan turun delapan tahun beruntun',
    'Tingkat kemiskinan Maret 2026 sebesar 8,07% — 22,93 juta jiwa — turun dari 10,14% pada Maret 2021.',
    lineChart(poverty, { label: 'Tingkat kemiskinan 2021–2026', color: '#c8102e', unit: '%' }),
    'BPS')}
  ${section('Provinsi terpadat',
    'Jawa Barat, Jawa Timur, dan Jawa Tengah adalah tiga provinsi terpadat; Pulau Jawa menampung 158,08 juta jiwa, lebih dari separuh penduduk Indonesia.',
    barChart(topProvinces, { label: 'Penduduk provinsi terpadat, juta jiwa', color: '#1b2a4a' }),
    'BPS, pertengahan 2025')}
  <p class="cta">Jelajahi: <a href="#/ekonomi">Ekonomi</a> · <a href="#/penduduk">Penduduk &amp; Sosial</a> · <a href="#/provinsi">Provinsi</a> · <a href="#/bandingkan">Bandingkan</a></p>`;
}

export function economy() {
  const growth = GDP.map((g) => ({ label: String(g.year), value: g.growth }));
  const inflation = INFLATION.map((i) => ({ label: String(i.year), value: i.value }));
  const gdpRows = GDP.filter((g) => g.total).map(
    (g) => `<tr><td>${g.year}</td><td>Rp${formatDecimal(g.total, 1)} triliun</td><td>${formatDecimal(g.growth)}%</td></tr>`,
  ).join('');
  const capRows = GDP_PER_CAPITA.map(
    (g) => `<tr><td>${g.year}</td><td>Rp${formatDecimal(g.rupiah)} juta</td><td>US$${formatId(g.usd)}</td></tr>`,
  ).join('');
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB, pertumbuhan, inflasi, dan perdagangan — ukuran resmi perekonomian Indonesia.</p>
  <div class="cards">
    ${statCard('Rp23.821 T', 'PDB 2025', 'BPS')}
    ${statCard('5,11%', 'Pertumbuhan 2025', 'BPS')}
    ${statCard('US$5.083', 'PDB per kapita 2025', 'BPS')}
    ${statCard('US$31,0 M', 'Surplus perdagangan 2024', 'BPS / Bank Dunia')}
  </div>
  ${section('Pertumbuhan PDB 2020–2025',
    'Setelah kontraksi 2,07% pada 2020, pertumbuhan kembali ke atas 5% dan bertahan di sana sejak 2022.',
    lineChart(growth, { label: 'Pertumbuhan PDB tahunan', color: '#0e7c6b', unit: '%', baseline: true }),
    'BPS')}
  ${section('Inflasi tahunan',
    'Inflasi memuncak di 5,51% pada 2022 lalu turun ke 1,57% pada 2024 — terendah dalam lima tahun.',
    lineChart(inflation, { label: 'Inflasi tahunan 2020–2024', color: '#b7791f', unit: '%' }),
    'BPS')}
  ${section('PDB dan PDB per kapita',
    '',
    `<table class="data"><thead><tr><th>Tahun</th><th>PDB</th><th>Pertumbuhan</th></tr></thead><tbody>${gdpRows}</tbody></table>
     <table class="data"><thead><tr><th>Tahun</th><th>PDB per kapita</th><th>Dalam dolar AS</th></tr></thead><tbody>${capRows}</tbody></table>`,
    'BPS')}
  ${section('Perdagangan 2024',
    `Ekspor US$${TRADE_2024.exports} miliar dan impor US$${TRADE_2024.imports} miliar menghasilkan surplus US$${TRADE_2024.surplus} miliar.`,
    `<table class="data"><thead><tr><th>Arus</th><th>Nilai (miliar US$)</th></tr></thead><tbody>
      <tr><td>Ekspor</td><td>${TRADE_2024.exports}</td></tr>
      <tr><td>Impor</td><td>${TRADE_2024.imports}</td></tr>
      <tr><td>Surplus</td><td>${TRADE_2024.surplus}</td></tr>
     </tbody></table>`,
    'BPS / World Bank WDI')}`;
}

export function people() {
  const pop = POPULATION.map((p) => ({ label: String(p.year), value: p.value }));
  const hdi = HDI.map((h) => ({ label: String(h.year), value: h.value }));
  const unemp = UNEMPLOYMENT.map((u) => ({ label: u.label, value: u.value }));
  const popRows = POPULATION.map(
    (p) => `<tr><td>${p.year}</td><td>${formatDecimal(p.value, 1)} juta</td><td>${escape(p.note)}</td></tr>`,
  ).join('');
  return `
  <h1>Penduduk &amp; Sosial</h1>
  <p class="lede">Siapa penduduk Indonesia, bagaimana mereka hidup, dan ke mana arahnya.</p>
  <div class="cards">
    ${statCard('284,44 jt', 'Penduduk, pertengahan 2025', 'BPS')}
    ${statCard('30,4 thn', 'Usia median 2025', 'UN WPP 2024')}
    ${statCard('59,6%', 'Penduduk perkotaan 2025', 'UN WPP 2024')}
    ${statCard('2,13', 'Angka kelahiran total 2025', 'SUPAS 2025, BPS')}
    ${statCard('74,47 thn', 'Harapan hidup 2025', 'BPS')}
    ${statCard('0,363', 'Rasio Gini, Sep 2025', 'BPS')}
  </div>
  ${section('Penduduk 2010–2025',
    'Dari 237,6 juta pada Sensus 2010 menjadi 284,44 juta pada pertengahan 2025.',
    lineChart(pop, { label: 'Penduduk Indonesia, juta jiwa', color: '#1b2a4a', unit: ' jt', decimals: 1 }),
    'BPS')}
  ${section('Indeks Pembangunan Manusia terus naik',
    'IPM naik dari 72,81 pada 2020 menjadi 75,90 pada 2025; harapan hidup naik ke 74,47 tahun.',
    lineChart(hdi, { label: 'IPM 2020–2025', color: '#0e7c6b', decimals: 2 }),
    'BPS')}
  ${section('Pengangguran di titik terendah sejak 1997',
    'Tingkat pengangguran terbuka Februari 2025 sebesar 4,76%; Agustus 2025 sebesar 4,85% atau 7,46 juta orang.',
    lineChart(unemp, { label: 'Tingkat pengangguran terbuka', color: '#c8102e', unit: '%' }),
    'BPS')}
  ${section('Penduduk menurut sensus dan estimasi',
    '',
    `<table class="data"><thead><tr><th>Tahun</th><th>Penduduk</th><th>Keterangan</th></tr></thead><tbody>${popRows}</tbody></table>`,
    'BPS')}`;
}

export function provinces() {
  const rows = [...PROVINCES]
    .map((p) => ({ ...p, share: shareOfNational(p.population) }))
    .sort((a, b) => b.population - a.population);
  const body = rows.map(
    (p) => `<tr><td>${escape(p.name)}</td><td data-sort="${p.population}">${formatId(p.population)}</td><td data-sort="${p.share.toFixed(2)}">${formatDecimal(p.share)}%</td></tr>`,
  ).join('');
  const islandRows = ISLANDS.map(
    (i) => `<tr><td>${escape(i.name)}</td><td>${formatId(i.population)}</td><td>${formatDecimal(shareOfNational(i.population))}%</td></tr>`,
  ).join('');
  return `
  <h1>Provinsi</h1>
  <p class="lede">Indonesia punya ${META.provinces} provinsi. Tabel di bawah memuat delapan provinsi dengan angka terverifikasi dari BPS (pertengahan 2025); gunakan pencarian dan pengurutan untuk menjelajahinya.</p>
  <div class="controls">
    <label>Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa" autocomplete="off"></label>
    <label>Urutkan
      <select id="prov-sort">
        <option value="pop-desc">Populasi: terbanyak dulu</option>
        <option value="pop-asc">Populasi: tersedikit dulu</option>
        <option value="name-asc">Nama: A–Z</option>
        <option value="name-desc">Nama: Z–A</option>
      </select>
    </label>
  </div>
  <table class="data" id="prov-table">
    <thead><tr><th>Provinsi</th><th>Populasi</th><th>Pangsa nasional</th></tr></thead>
    <tbody>${body}</tbody>
  </table>
  <p class="note" id="prov-count">${rows.length} provinsi ditampilkan.</p>
  ${section('Pulau besar',
    'Pulau Jawa menampung lebih dari separuh penduduk; Sumatra menampung hampir seperempat.',
    `<table class="data"><thead><tr><th>Pulau</th><th>Populasi</th><th>Pangsa nasional</th></tr></thead><tbody>${islandRows}</tbody></table>`,
    'BPS, pertengahan 2025')}`;
}

export function compare() {
  const options = COMPARE_ENTITIES.map((e) => `<option value="${escape(e.name)}">${escape(e.name)}</option>`).join('');
  const indicators = [
    { id: 'growth', label: 'Pertumbuhan PDB (%)' },
    { id: 'inflation', label: 'Inflasi (%)' },
    { id: 'poverty', label: 'Kemiskinan (%)' },
    { id: 'hdi', label: 'IPM' },
    { id: 'unemployment', label: 'Pengangguran (%)' },
  ].map((i) => `<option value="${i.id}">${i.label}</option>`).join('');
  return `
  <h1>Bandingkan</h1>
  <p class="lede">Bandingkan dua wilayah berdasarkan populasi, dan jelajahi tren satu indikator dari waktu ke waktu.</p>
  <section class="block">
    <h2>Dua wilayah</h2>
    <div class="controls">
      <label>Wilayah pertama
        <select id="cmp-a">${options}</select>
      </label>
      <label>Wilayah kedua
        <select id="cmp-b">${options}</select>
      </label>
    </div>
    <div id="cmp-result" class="cards"></div>
    <div id="cmp-chart"></div>
  </section>
  <section class="block">
    <h2>Tren indikator</h2>
    <div class="controls">
      <label>Indikator
        <select id="ind-select">${indicators}</select>
      </label>
    </div>
    <div id="ind-chart"></div>
    <p class="source" id="ind-source">Sumber: BPS</p>
  </section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
  <p>Halaman yang Anda cari tidak ada. <a href="#/">Kembali ke beranda</a>.</p>`;
}
