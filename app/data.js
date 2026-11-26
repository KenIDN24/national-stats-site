// All figures are published statistics, each with its source and year.
// Sources: BPS (Statistics Indonesia), World Bank WDI, UN World Population
// Prospects 2024. Nothing here is estimated or invented: a figure appears
// only when a published release backs it.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  landKm2: 1890180,
  provinces: 38,
  sources: ['BPS (Statistics Indonesia)', 'World Bank WDI', 'UN World Population Prospects 2024'],
};

// Population, millions. 2010 and 2020 are censuses; 2024 and mid-2025 are BPS estimates.
export const POPULATION = [
  { year: 2010, value: 237.6, note: 'Sensus 2010' },
  { year: 2020, value: 270.2, note: 'Sensus 2020' },
  { year: 2024, value: 281.6, note: 'Estimasi BPS' },
  { year: 2025, value: 284.44, note: 'Pertengahan 2025, BPS' },
];

export const PEOPLE = {
  medianAge: { value: 30.4, year: 2025, source: 'UN WPP 2024', unit: 'tahun' },
  urbanShare: { value: 59.6, year: 2025, source: 'UN WPP 2024', unit: '%' },
  fertility: { value: 2.13, year: 2025, source: 'SUPAS 2025, BPS', unit: 'anak per perempuan' },
  lifeExpectancy: [
    { year: 2024, value: 74.15 },
    { year: 2025, value: 74.47 },
  ],
};

// GDP, trillion rupiah, and annual growth, percent (BPS).
export const GDP = [
  { year: 2020, total: null, growth: -2.07 },
  { year: 2021, total: null, growth: 3.7 },
  { year: 2022, total: null, growth: 5.31 },
  { year: 2023, total: null, growth: 5.05 },
  { year: 2024, total: 22139.0, growth: 5.03 },
  { year: 2025, total: 23821.1, growth: 5.11 },
];

export const GDP_PER_CAPITA = [
  { year: 2024, rupiah: 78.62, usd: 4960 },
  { year: 2025, rupiah: 83.7, usd: 5083 },
];

// Annual inflation, percent (BPS).
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate (TPT), percent (BPS).
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07, label: '2020' },
  { year: 2021, value: 6.49, label: '2021' },
  { year: 2022, value: 5.86, label: '2022' },
  { year: 2023, value: 5.32, label: '2023' },
  { year: 2024, value: 4.91, label: 'Agust 2024' },
  { year: 2025, value: 4.76, label: 'Feb 2025' },
  { year: 2025.5, value: 4.85, label: 'Agust 2025' },
];

// Poverty rate, percent of population (BPS). March 2025: 23.85 million people,
// poverty line Rp609.160 per capita per month.
export const POVERTY = [
  { label: 'Mar 2021', value: 10.14 },
  { label: 'Mar 2022', value: 9.54 },
  { label: 'Mar 2023', value: 9.36 },
  { label: 'Mar 2024', value: 9.03 },
  { label: 'Sep 2024', value: 8.57 },
  { label: 'Mar 2025', value: 8.47, people: 23.85 },
  { label: 'Sep 2025', value: 8.25, people: 23.36 },
  { label: 'Mar 2026', value: 8.07, people: 22.93 },
];

// Human Development Index (BPS).
export const HDI = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

// Gini ratio (BPS).
export const GINI = [
  { label: 'Mar 2025', value: 0.375 },
  { label: 'Sep 2025', value: 0.363 },
];

// Trade 2024, billion US dollars (BPS / World Bank).
export const TRADE_2024 = { exports: 264.7, imports: 233.7, surplus: 31.0 };

// Provinces with verified mid-2025 populations (BPS). Eight provinces are
// listed individually; the island totals below cover the rest. Indonesia has
// 38 provinces in total.
export const PROVINCES = [
  { name: 'Jawa Barat', population: 50759003 },
  { name: 'Jawa Timur', population: 42089271 },
  { name: 'Jawa Tengah', population: 38233933 },
  { name: 'Banten', population: 12537400 },
  { name: 'DKI Jakarta', population: 10678000 },
  { name: 'DI Yogyakarta', population: 3781500 },
  { name: 'Papua Barat', population: 587645 },
  { name: 'Papua Selatan', population: 549651 },
];

export const ISLANDS = [
  { name: 'Pulau Jawa', population: 158079100 },
  { name: 'Pulau Sumatra', population: 62259500 },
];

// Everything comparable on the compare page: provinces plus island totals.
export const COMPARE_ENTITIES = [
  ...PROVINCES,
  ...ISLANDS.map((i) => ({ name: i.name, population: i.population })),
];

export function shareOfNational(population) {
  return (population / 284440000) * 100;
}

export function formatId(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatDecimal(n, digits = 2) {
  return n.toFixed(digits).replace('.', ',');
}
