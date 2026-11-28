// data.js — every figure shown on China in Numbers lives in this one file.
// Source: National Bureau of Statistics of China, annual statistical releases
// (2024 data, published 2025). Units are stated beside each series.

window.CN = {
  // ---- Population, end of 2024 ----
  population: {
    totalMillions: 1408.28,
    changeMillions: -1.39,
    birthsMillions: 9.54,
    deathsMillions: 10.93,
    naturalGrowthPerMille: -0.99,
    urbanMillions: 943.50,
    ruralMillions: 464.78,
    urbanizationPct: 67.00,
    maleMillions: 719.09,
    malePct: 51.1,
    femaleMillions: 689.19,
    femalePct: 48.9,
    lifeExpectancyYears: 79.0,
    // Age structure for three reference years (shares of total population, %).
    // 2024 uses the annual release bands (0–15 / 16–59 / 60+); 2000 and 2010
    // are the census structures published by the NBS (0–14 / 15–59 / 60+).
    ageByYear: {
      2000: { label: '2000 census', note: 'Census bands 0–14 / 15–59 / 60+', bands: [ { name: 'Children', pct: 22.9 }, { name: 'Working age', pct: 66.8 }, { name: 'Ages 60+', pct: 10.3 } ], seniors65: 7.0 },
      2010: { label: '2010 census', note: 'Census bands 0–14 / 15–59 / 60+', bands: [ { name: 'Children', pct: 16.6 }, { name: 'Working age', pct: 70.1 }, { name: 'Ages 60+', pct: 13.3 } ], seniors65: 8.9 },
      2024: { label: '2024', note: 'Annual release bands 0–15 / 16–59 / 60+', bands: [ { name: 'Children', pct: 17.1 }, { name: 'Working age', pct: 60.9 }, { name: 'Ages 60+', pct: 22.0 } ], seniors65: 15.6 }
    },
    ageCounts2024: [
      { band: 'Ages 0–15', millions: 239.99, pct: 17.1 },
      { band: 'Ages 16–59', millions: 857.98, pct: 60.9 },
      { band: 'Ages 60 and over', millions: 310.31, pct: 22.0 },
      { band: 'Ages 65 and over', millions: 220.23, pct: 15.6 }
    ],
    // Year-end total population, millions.
    trend: [
      [2014, 1367.82], [2015, 1374.62], [2016, 1382.71], [2017, 1390.08],
      [2018, 1395.38], [2019, 1400.05], [2020, 1411.78], [2021, 1412.60],
      [2022, 1411.75], [2023, 1409.67], [2024, 1408.28]
    ],
    // Births per year, millions.
    birthsTrend: [
      [2016, 17.86], [2017, 17.23], [2018, 15.23], [2019, 14.65],
      [2020, 12.00], [2021, 10.62], [2022, 9.56], [2023, 9.02], [2024, 9.54]
    ]
  },

  // ---- Economy, 2024 ----
  economy: {
    gdpTrillionYuan: 134.91,
    gdpGrowthPct: 5.0,
    gdpPerCapitaYuan: 95749,
    sectors: [
      { name: 'Primary (agriculture)', trillionYuan: 9.14, pct: 6.8 },
      { name: 'Secondary (industry & construction)', trillionYuan: 49.21, pct: 36.5 },
      { name: 'Tertiary (services)', trillionYuan: 76.56, pct: 56.7 }
    ],
    // GDP, trillion yuan, current prices.
    gdpTrend: [
      [2015, 68.9], [2016, 74.6], [2017, 83.2], [2018, 92.0], [2019, 99.1],
      [2020, 101.6], [2021, 114.4], [2022, 121.0], [2023, 126.6], [2024, 134.9]
    ],
    indicators: [
      { name: 'Retail sales of consumer goods', value: '48.79 trillion yuan', change: '+3.5%', note: 'Total retail sales, 2024' },
      { name: 'Fixed-asset investment', value: '51.44 trillion yuan', change: '+3.1%', note: 'Excluding rural households' },
      { name: 'Foreign trade in goods', value: '43.85 trillion yuan', change: '+5.0%', note: 'Imports plus exports' },
      { name: 'Grain output', value: '706.5 million tonnes', change: 'first year above 700 Mt', note: 'A record harvest' },
      { name: 'Consumer price index', value: '+0.2%', change: '2024 average', note: 'Prices almost flat on the year' },
      { name: 'Urban surveyed unemployment', value: '5.1%', change: '2024 average', note: '12.56 million new urban jobs created' },
      { name: 'Per-capita GDP', value: '95,749 yuan', change: '+5.0% real GDP growth', note: 'Population averaged over the year' }
    ]
  },

  // ---- Income & living standards, 2024 ----
  living: {
    disposableIncomeYuan: 41314,
    incomeNominalGrowthPct: 5.1,
    incomeRealGrowthPct: 5.3,
    urbanIncomeYuan: 54188,
    ruralIncomeYuan: 23119,
    medianIncomeYuan: 34707,
    cpiChangePct: 0.2,
    pm25Micrograms: 29.3,
    forestCoveragePct: 25,
    indicators: [
      { name: 'Per-capita disposable income', group: 'Income', value: '41,314 yuan', detail: 'Up 5.1% nominal, 5.3% in real terms' },
      { name: 'Urban disposable income', group: 'Income', value: '54,188 yuan', detail: 'Per urban resident' },
      { name: 'Rural disposable income', group: 'Income', value: '23,119 yuan', detail: 'Per rural resident; urban–rural ratio 2.34' },
      { name: 'Median disposable income', group: 'Income', value: '34,707 yuan', detail: '84% of the mean' },
      { name: 'Consumer price index', group: 'Prices', value: '+0.2%', detail: '2024 average over 2023' },
      { name: 'Retail sales', group: 'Consumption', value: '48.79 trillion yuan', detail: 'Up 3.5% year on year' },
      { name: 'New urban jobs', group: 'Employment', value: '12.56 million', detail: 'Created during 2024' },
      { name: 'Urban unemployment rate', group: 'Employment', value: '5.1%', detail: 'Surveyed rate, annual average' },
      { name: 'Life expectancy', group: 'Health', value: '79.0 years', detail: 'Average life expectancy at birth' },
      { name: 'PM2.5 concentration', group: 'Environment', value: '29.3 µg/m³', detail: 'Average across prefecture-level cities' },
      { name: 'Forest coverage', group: 'Environment', value: 'over 25%', detail: 'Share of land area under forest' },
      { name: 'Grain output', group: 'Food', value: '706.5 million tonnes', detail: 'First year above 700 million tonnes' }
    ]
  },

  // ---- Provinces, 2024 ----
  provinces: [
    { name: 'Guangdong', gdp: 14.16, pop: 127.8 },
    { name: 'Jiangsu', gdp: 13.70, pop: 85.3 },
    { name: 'Shandong', gdp: 9.86, pop: 100.8 },
    { name: 'Zhejiang', gdp: 9.01, pop: 66.7 },
    { name: 'Sichuan', gdp: 6.47, pop: 83.6 },
    { name: 'Henan', gdp: 6.36, pop: 97.9 },
    { name: 'Hubei', gdp: 6.00, pop: 58.3 },
    { name: 'Fujian', gdp: 5.78, pop: null },
    { name: 'Shanghai', gdp: 5.39, pop: null },
    { name: 'Hunan', gdp: 5.33, pop: 65.4 },
    { name: 'Anhui', gdp: 5.06, pop: 61.2 },
    { name: 'Beijing', gdp: 4.98, pop: null },
    { name: 'Hebei', gdp: 4.75, pop: 73.8 },
    { name: 'Shaanxi', gdp: 3.55, pop: null },
    { name: 'Chongqing', gdp: 3.22, pop: null }
  ]
};
