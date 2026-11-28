// app.js — shared behaviour for every page of China in Numbers:
// navigation state plus each page's working controls. All data comes from
// data.js and all charts from charts.js; nothing is fetched.

(function () {
  var D = window.CN;

  function $(id) { return document.getElementById(id); }
  function fmt(n) { return n.toLocaleString('en-US'); }

  // ---- Navigation: mark the link for the page being viewed ----
  function markNav() {
    var page = location.pathname.split('/').pop() || 'index.html';
    if (page === '') page = 'index.html';
    document.querySelectorAll('nav.main a').forEach(function (a) {
      if (a.getAttribute('href') === page) a.classList.add('active');
    });
  }

  // ---- Overview page: GDP / population / births metric switcher ----
  function initHome() {
    var host = $('home-chart');
    if (!host) return;
    var series = {
      gdp: { points: D.economy.gdpTrend, color: '#b03a2e', title: 'Gross domestic product', unit: 'trillion yuan, current prices', blurb: 'GDP reached 134.9 trillion yuan in 2024, up 5.0% in real terms — a near-doubling in a decade.' },
      population: { points: D.population.trend, color: '#1f5fa8', title: 'Total population at year end', unit: 'millions of people', blurb: 'The population peaked at 1,412.6 million in 2021 and has eased since, to 1,408.3 million at the end of 2024.' },
      births: { points: D.population.birthsTrend, color: '#2e7d5b', title: 'Births per year', unit: 'millions of babies', blurb: 'Births rebounded to 9.54 million in 2024, the year of the dragon, after a record low of 9.02 million in 2023.' }
    };
    function show(key) {
      var s = series[key];
      host.innerHTML = '';
      host.appendChild(Charts.line(s.points, { color: s.color }));
      $('home-chart-title').textContent = s.title;
      $('home-chart-unit').textContent = s.unit;
      $('home-chart-blurb').textContent = s.blurb;
      document.querySelectorAll('[data-metric]').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-metric') === key);
      });
    }
    document.querySelectorAll('[data-metric]').forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-metric')); });
    });
    show('gdp');
  }

  // ---- Population page: year buttons switch the age donut and numbers ----
  function initPopulation() {
    var donutHost = $('age-donut');
    if (!donutHost) return;
    function show(year) {
      var entry = D.population.ageByYear[year];
      donutHost.innerHTML = '';
      donutHost.appendChild(Charts.donut(entry.bands, entry.label, 'age structure'));
      var legend = $('age-legend');
      legend.innerHTML = '';
      entry.bands.forEach(function (b, i) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="swatch" style="background:' + Charts.palette[i] + '"></span>' +
          b.name + ' — <strong>' + b.pct.toFixed(1) + '%</strong>';
        legend.appendChild(li);
      });
      $('age-note').textContent = entry.note + '. Residents aged 65 and over: ' + entry.seniors65.toFixed(1) + '% of the total.';
      document.querySelectorAll('[data-age-year]').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-age-year') === String(year));
      });
    }
    document.querySelectorAll('[data-age-year]').forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-age-year')); });
    });
    show('2024');

    var births = $('births-chart');
    if (births) births.appendChild(Charts.bar(
      D.population.birthsTrend.map(function (p) { return [p[0], p[1]]; }), { color: '#2e7d5b' }));
    var popTrend = $('pop-trend');
    if (popTrend) popTrend.appendChild(Charts.line(D.population.trend, { color: '#1f5fa8' }));
    var urban = $('urban-split');
    if (urban) urban.appendChild(Charts.hbar([
      { name: 'Urban', value: D.population.urbanMillions },
      { name: 'Rural', value: D.population.ruralMillions }
    ], { format: function (v) { return fmt(v) + ' M'; } }));
  }

  // ---- Economy page: sector donut + GDP trend + indicator filter ----
  function initEconomy() {
    var donutHost = $('sector-donut');
    if (donutHost) {
      donutHost.appendChild(Charts.donut(
        D.economy.sectors.map(function (s) { return { name: s.name, pct: s.pct }; }),
        '134.91 T yuan', 'GDP by sector, 2024'));
      var legend = $('sector-legend');
      D.economy.sectors.forEach(function (s, i) {
        var li = document.createElement('li');
        li.innerHTML = '<span class="swatch" style="background:' + Charts.palette[i] + '"></span>' +
          s.name + ' — <strong>' + s.pct + '%</strong> (' + s.trillionYuan.toFixed(2) + ' T yuan)';
        legend.appendChild(li);
      });
    }
    var trend = $('gdp-trend');
    if (trend) trend.appendChild(Charts.line(D.economy.gdpTrend, { color: '#b03a2e' }));
    wireFilter('econ-search', 'econ-table');
  }

  // ---- Living page: indicator search filter ----
  function initLiving() {
    wireFilter('living-search', 'living-table');
    var split = $('income-split');
    if (split) split.appendChild(Charts.hbar([
      { name: 'Urban', value: D.living.urbanIncomeYuan },
      { name: 'National', value: D.living.disposableIncomeYuan },
      { name: 'Median', value: D.living.medianIncomeYuan },
      { name: 'Rural', value: D.living.ruralIncomeYuan }
    ], { format: function (v) { return fmt(v) + ' yuan'; }, color: '#1f5fa8' }));
  }

  // Live text filter over a table body: rows not matching are hidden and a
  // counter reports how many remain.
  function wireFilter(inputId, tableId) {
    var input = $(inputId), table = $(tableId);
    if (!input || !table) return;
    var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
    var counter = $(inputId + '-count');
    function apply() {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (r) {
        var hit = r.textContent.toLowerCase().indexOf(q) !== -1;
        r.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      if (counter) counter.textContent = shown + ' of ' + rows.length + ' indicators';
    }
    input.addEventListener('input', apply);
    apply();
  }

  // ---- Regions page: sortable table + province detail panel ----
  function initRegions() {
    var tbody = $('province-body');
    if (!tbody) return;
    var rows = D.provinces.slice();
    var sortKey = 'gdp', sortDir = -1;

    function perCapita(p) { return p.pop ? Math.round(p.gdp * 1e12 / (p.pop * 1e6)) : null; }

    function render() {
      rows.sort(function (a, b) {
        var va = sortKey === 'perCapita' ? perCapita(a) : a[sortKey];
        var vb = sortKey === 'perCapita' ? perCapita(b) : b[sortKey];
        if (va === null || va === undefined) return 1;
        if (vb === null || vb === undefined) return -1;
        return (va < vb ? -1 : va > vb ? 1 : 0) * sortDir;
      });
      tbody.innerHTML = '';
      rows.forEach(function (p, i) {
        var pc = perCapita(p);
        var tr = document.createElement('tr');
        tr.innerHTML = '<td>' + (i + 1) + '</td><td><strong>' + p.name + '</strong></td>' +
          '<td class="num">' + p.gdp.toFixed(2) + '</td>' +
          '<td class="num">' + (p.pop ? p.pop.toFixed(1) : '—') + '</td>' +
          '<td class="num">' + (pc ? fmt(pc) : '—') + '</td>';
        tr.addEventListener('click', function () { showDetail(p.name); });
        tbody.appendChild(tr);
      });
      document.querySelectorAll('#province-table th[data-sort]').forEach(function (th) {
        var key = th.getAttribute('data-sort');
        th.classList.toggle('sorted', key === sortKey);
        th.querySelector('.arrow').textContent = key === sortKey ? (sortDir === -1 ? ' ▼' : ' ▲') : '';
      });
    }

    document.querySelectorAll('#province-table th[data-sort]').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-sort');
        if (key === sortKey) sortDir = -sortDir; else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
        render();
      });
    });

    var select = $('province-select');
    D.provinces.forEach(function (p) {
      var opt = document.createElement('option');
      opt.value = p.name; opt.textContent = p.name;
      select.appendChild(opt);
    });
    select.addEventListener('change', function () { showDetail(select.value); });

    function showDetail(name) {
      var p = D.provinces.filter(function (x) { return x.name === name; })[0];
      if (!p) return;
      select.value = name;
      var rank = D.provinces.slice().sort(function (a, b) { return b.gdp - a.gdp; }).indexOf(p) + 1;
      var pc = perCapita(p);
      $('detail-name').textContent = p.name;
      $('detail-body').innerHTML =
        '<div class="detail-grid">' +
        '<div><span>GDP 2024</span><strong>' + p.gdp.toFixed(2) + ' trillion yuan</strong></div>' +
        '<div><span>GDP rank</span><strong>#' + rank + ' of the 15 listed</strong></div>' +
        '<div><span>Resident population</span><strong>' + (p.pop ? p.pop.toFixed(1) + ' million' : 'not in the top-10 table') + '</strong></div>' +
        '<div><span>GDP per resident</span><strong>' + (pc ? fmt(pc) + ' yuan' : '—') + '</strong></div>' +
        '<div><span>Share of national GDP</span><strong>' + (p.gdp / D.economy.gdpTrillionYuan * 100).toFixed(1) + '%</strong></div>' +
        '</div>';
    }

    var chart = $('province-chart');
    if (chart) chart.appendChild(Charts.hbar(
      D.provinces.slice(0, 10).map(function (p) { return { name: p.name, value: p.gdp }; }),
      { format: function (v) { return v.toFixed(2) + ' T'; }, color: '#b03a2e' }));

    render();
    showDetail('Guangdong');
  }

  markNav();
  initHome();
  initPopulation();
  initEconomy();
  initLiving();
  initRegions();
})();
