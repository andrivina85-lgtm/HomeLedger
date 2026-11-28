// SVG charts drawn from the household's own numbers. No library, no network:
// plain SVG strings the views drop into the page.

import { moneyShort } from './format.js';

const COLORS = [
  '#2f7d5b', '#3f8f6b', '#5aa98a', '#7fbfa3', '#a5d3bd',
  '#c98a2e', '#d9a441', '#e0b95c', '#8a6fb8', '#6b8fc7',
];

export function colorFor(index) {
  return COLORS[index % COLORS.length];
}

// Horizontal bars: one row per category, amount at the end of the bar.
export function barChart(rows, width = 560) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  const rowH = 34;
  const height = rows.length * rowH + 8;
  const labelW = 110;
  const valueW = 76;
  const trackW = width - labelW - valueW;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Spending by category chart" class="chart">`;
  rows.forEach((row, i) => {
    const y = 8 + i * rowH;
    const w = Math.max(2, (row.value / max) * trackW);
    out += `<text x="0" y="${y + 16}" class="chart-label">${row.label}</text>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${trackW}" height="16" rx="8" class="chart-track"/>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${w}" height="16" rx="8" fill="${colorFor(i)}"/>`;
    out += `<text x="${labelW + trackW + 10}" y="${y + 16}" class="chart-value">${moneyShort(row.value)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Vertical bars: income beside spending for each month.
export function monthChart(months, width = 560) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent]), 1);
  const height = 220;
  const base = 190;
  const groupW = width / months.length;
  const barW = 22;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly income and spending chart" class="chart">`;
  out += `<line x1="0" y1="${base}" x2="${width}" y2="${base}" class="chart-axis"/>`;
  months.forEach((m, i) => {
    const cx = i * groupW + groupW / 2;
    const hIn = (m.income / max) * 160;
    const hSp = (m.spent / max) * 160;
    out += `<rect x="${cx - barW - 4}" y="${base - hIn}" width="${barW}" height="${hIn}" rx="4" fill="#2f7d5b"/>`;
    out += `<rect x="${cx + 4}" y="${base - hSp}" width="${barW}" height="${hSp}" rx="4" fill="#c98a2e"/>`;
    out += `<text x="${cx}" y="${base + 18}" text-anchor="middle" class="chart-label">${m.month}</text>`;
  });
  out += `<text x="4" y="16" class="chart-legend"><tspan fill="#2f7d5b">■</tspan> Income <tspan fill="#c98a2e">■</tspan> Spent</text>`;
  out += '</svg>';
  return out;
}

// Donut: each category's share of total spending.
export function donutChart(rows, size = 200) {
  const total = rows.reduce((sum, r) => sum + r.value, 0) || 1;
  const r = 80;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  let out = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Share of spending by category" class="chart donut">`;
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const len = frac * circ;
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colorFor(i)}" stroke-width="26" stroke-dasharray="${len} ${circ - len}" stroke-dashoffset="${-offset}" />`;
    offset += len;
  });
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${moneyShort(total)}</text>`;
  out += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-caption">spent in Nov</text>`;
  out += '</svg>';
  return out;
}
