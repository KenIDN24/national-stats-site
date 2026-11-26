// Small SVG charts, drawn by hand — no library, no network. Every chart
// scales to its data, labels its axes and prints its values, so a reader can
// check a number without hovering.

function svgOpen(width, height, label) {
  // Inline SVG in HTML needs no xmlns attribute, so the markup names no
  // outside URL at all — the site's source holds zero absolute URLs.
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}">`;
}

function niceTicks(min, max, count = 4) {
  if (min === max) return [min];
  const step = (max - min) / count;
  const ticks = [];
  for (let i = 0; i <= count; i++) ticks.push(min + step * i);
  return ticks;
}

// A line chart. points: [{label, value}]. options: {color, unit, decimals,
// width, height, baseline} — baseline draws a zero line when the series
// crosses zero (growth rates do).
export function lineChart(points, options = {}) {
  const w = options.width ?? 640;
  const h = options.height ?? 260;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const color = options.color ?? '#c8102e';
  const decimals = options.decimals ?? 2;
  const unit = options.unit ?? '';
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (options.baseline) {
    min = Math.min(min, 0);
    max = Math.max(max, 0);
  }
  const span = max - min || 1;
  min -= span * 0.08;
  const x = (i) => padL + (i * (w - padL - padR)) / Math.max(points.length - 1, 1);
  const y = (v) => padT + ((max - v) / (span * 1.16)) * (h - padT - padB);
  const ticks = niceTicks(min, max, 4);
  let s = svgOpen(w, h, options.label ?? 'Line chart');
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="none"/>`;
  for (const t of ticks) {
    const yy = y(t);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e3ddd2" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#5c6470">${t.toFixed(decimals)}${unit}</text>`;
  }
  if (options.baseline) {
    const zy = y(0);
    s += `<line x1="${padL}" y1="${zy}" x2="${w - padR}" y2="${zy}" stroke="#1c2333" stroke-width="1.2"/>`;
  }
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  s += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    s += `<text x="${x(i)}" y="${y(p.value) - 9}" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2333">${p.value.toFixed(decimals)}${unit}</text>`;
    s += `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5c6470">${p.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// A horizontal bar chart. items: [{label, value, display}]. options: {color,
// unit, decimals, width, barHeight, labelWidth}.
export function barChart(items, options = {}) {
  const w = options.width ?? 640;
  const barH = options.barHeight ?? 26;
  const gap = 10;
  const labelW = options.labelWidth ?? 120;
  const h = items.length * (barH + gap) + 16;
  const color = options.color ?? '#1b2a4a';
  const decimals = options.decimals ?? 1;
  const unit = options.unit ?? '';
  const max = Math.max(...items.map((i) => i.value));
  let s = svgOpen(w, h, options.label ?? 'Bar chart');
  items.forEach((item, i) => {
    const y = 8 + i * (barH + gap);
    const bw = Math.max(2, ((w - labelW - 90) * item.value) / max);
    s += `<text x="0" y="${y + barH / 2 + 4}" font-size="12" fill="#1c2333">${item.label}</text>`;
    s += `<rect x="${labelW}" y="${y}" width="${bw}" height="${barH}" rx="3" fill="${color}"/>`;
    s += `<text x="${labelW + bw + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="700" fill="#1c2333">${item.display ?? item.value.toFixed(decimals) + unit}</text>`;
  });
  s += '</svg>';
  return s;
}
