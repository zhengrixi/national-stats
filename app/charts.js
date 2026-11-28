// charts.js — small inline-SVG chart builders. Every chart is drawn from the
// numbers in data.js; no images, no libraries, no network requests.

(function () {
  var PALETTE = ['#b03a2e', '#1f5fa8', '#2e7d5b', '#c07a1a', '#5b4a9e', '#3f7f8c'];

  function el(tag, attrs) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var key in attrs) node.setAttribute(key, attrs[key]);
    return node;
  }

  function text(x, y, str, attrs) {
    var node = el('text', attrs || {});
    node.setAttribute('x', x);
    node.setAttribute('y', y);
    node.textContent = str;
    return node;
  }

  function fmt(n) {
    return n.toLocaleString('en-US');
  }

  // Line chart of [year, value] points with labelled endpoints and min/max.
  function lineChart(points, opts) {
    opts = opts || {};
    var w = opts.width || 720, h = opts.height || 300;
    var padL = 52, padR = 46, padT = 22, padB = 30;
    var iw = w - padL - padR, ih = h - padT - padB;
    var values = points.map(function (p) { return p[1]; });
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    var span = (max - min) || 1;
    min -= span * 0.15; max += span * 0.15; span = max - min;
    var x0 = points[0][0], x1 = points[points.length - 1][0];
    function X(year) { return padL + (year - x0) / (x1 - x0) * iw; }
    function Y(v) { return padT + (1 - (v - min) / span) * ih; }
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'chart', role: 'img' });
    for (var g = 0; g <= 3; g++) {
      var gv = min + span * g / 3, gy = Y(gv);
      svg.appendChild(el('line', { x1: padL, x2: padL + iw, y1: gy, y2: gy, class: 'grid' }));
      svg.appendChild(text(padL - 8, gy + 4, fmt(Math.round(gv * 10) / 10), { class: 'axis', 'text-anchor': 'end' }));
    }
    var path = points.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
    svg.appendChild(el('path', { d: path + ' L' + X(x1) + ' ' + (padT + ih) + ' L' + X(x0) + ' ' + (padT + ih) + ' Z', class: 'area', fill: opts.color || PALETTE[0] }));
    svg.appendChild(el('path', { d: path, class: 'line', stroke: opts.color || PALETTE[0] }));
    points.forEach(function (p, i) {
      if (i === 0 || i === points.length - 1 || i % Math.ceil(points.length / 5) === 0) {
        svg.appendChild(el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3.4, class: 'dot', fill: opts.color || PALETTE[0] }));
        svg.appendChild(text(X(p[0]), h - 8, p[0], { class: 'axis', 'text-anchor': 'middle' }));
      }
    });
    var first = points[0], last = points[points.length - 1];
    svg.appendChild(text(X(first[0]) + 2, Y(first[1]) - 10, fmt(first[1]), { class: 'val' }));
    svg.appendChild(text(X(last[0]), Y(last[1]) - 10, fmt(last[1]), { class: 'val', 'text-anchor': 'end' }));
    return svg;
  }

  // Vertical bars for [label, value] pairs.
  function barChart(pairs, opts) {
    opts = opts || {};
    var w = opts.width || 720, h = opts.height || 300;
    var padL = 46, padR = 10, padT = 24, padB = 30;
    var iw = w - padL - padR, ih = h - padT - padB;
    var max = Math.max.apply(null, pairs.map(function (p) { return p[1]; })) * 1.12;
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'chart', role: 'img' });
    var slot = iw / pairs.length, bw = Math.min(52, slot * 0.62);
    pairs.forEach(function (p, i) {
      var bh = p[1] / max * ih, x = padL + slot * i + (slot - bw) / 2, y = padT + ih - bh;
      svg.appendChild(el('rect', { x: x, y: y, width: bw, height: bh, rx: 3, fill: opts.color || PALETTE[1] }));
      svg.appendChild(text(x + bw / 2, y - 6, fmt(p[1]), { class: 'val', 'text-anchor': 'middle' }));
      svg.appendChild(text(x + bw / 2, h - 8, p[0], { class: 'axis', 'text-anchor': 'middle' }));
    });
    svg.appendChild(el('line', { x1: padL, x2: padL + iw, y1: padT + ih, y2: padT + ih, class: 'base' }));
    return svg;
  }

  // Donut of {name, pct} slices with a centre label.
  function donutChart(slices, centreTop, centreBottom) {
    var size = 260, cx = size / 2, cy = size / 2, r = 96, inner = 58;
    var svg = el('svg', { viewBox: '0 0 ' + size + ' ' + size, class: 'chart donut', role: 'img' });
    var angle = -Math.PI / 2;
    slices.forEach(function (s, i) {
      var sweep = s.pct / 100 * Math.PI * 2;
      var a1 = angle + sweep;
      var large = sweep > Math.PI ? 1 : 0;
      var x0 = cx + r * Math.cos(angle), y0 = cy + r * Math.sin(angle);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var x2 = cx + inner * Math.cos(a1), y2 = cy + inner * Math.sin(a1);
      var x3 = cx + inner * Math.cos(angle), y3 = cy + inner * Math.sin(angle);
      var d = 'M' + x0 + ' ' + y0 + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1 + ' ' + y1 +
              ' L' + x2 + ' ' + y2 + ' A' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + x3 + ' ' + y3 + ' Z';
      svg.appendChild(el('path', { d: d, fill: PALETTE[i % PALETTE.length], class: 'slice' }));
      angle = a1;
    });
    svg.appendChild(text(cx, cy - 4, centreTop, { class: 'donut-top', 'text-anchor': 'middle' }));
    svg.appendChild(text(cx, cy + 18, centreBottom, { class: 'donut-bottom', 'text-anchor': 'middle' }));
    return svg;
  }

  // Horizontal bars for {name, value} rows, sorted as given.
  function hbarChart(rows, opts) {
    opts = opts || {};
    var w = opts.width || 720, rowH = 30, padL = 108, padR = 64, padT = 6;
    var h = padT * 2 + rows.length * rowH;
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
    var svg = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'chart', role: 'img' });
    rows.forEach(function (r, i) {
      var y = padT + i * rowH, bw = (w - padL - padR) * r.value / max;
      svg.appendChild(text(padL - 8, y + rowH / 2 + 4, r.name, { class: 'axis', 'text-anchor': 'end' }));
      svg.appendChild(el('rect', { x: padL, y: y + 5, width: bw, height: rowH - 10, rx: 3, fill: opts.color || PALETTE[2] }));
      svg.appendChild(text(padL + bw + 8, y + rowH / 2 + 4, (opts.format ? opts.format(r.value) : fmt(r.value)), { class: 'val' }));
    });
    return svg;
  }

  window.Charts = { line: lineChart, bar: barChart, donut: donutChart, hbar: hbarChart, palette: PALETTE };
})();
