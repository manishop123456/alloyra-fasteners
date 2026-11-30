/* Parametric drawings for the Nuts family (nuts + washers).
   Extends window.ALYdraw from draw.js without modifying it: calls for any other family
   are passed straight through. Same viewBox, centre line, CSS classes and defs as draw.js. */
(function () {
  const base = window.ALYdraw;
  const CY = 100, r = 17; // r = thread radius, matches draw.js
  const P = (d, c = 'o') => `<path class="${c}" d="${d}"/>`;
  const R = (x, y, w, h, c = 'o') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const Ln = (x1, y1, x2, y2, c = 't') => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const C = (cx, cy, rr, c = 'o') => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${rr}"/>`;
  const hexagon = (cx, cy, rr, c) => P(Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z', c);
  const bore = (x1, x2) => Ln(x1, CY - r, x2, CY - r, 'h') + Ln(x1, CY + r, x2, CY + r, 'h') + Ln(x1, CY - r * 0.8, x2, CY - r * 0.8, 'h') + Ln(x1, CY + r * 0.8, x2, CY + r * 0.8, 'h');

  // hex body seen across corners: three faces with chamfer arcs at both ends
  const hexSide = (x1, x2, a) => {
    const arcs = (x, k) => `M${x},${CY - a + 3}Q${x + k * 5},${CY - a * 0.75} ${x},${CY - a / 2 - 2}M${x},${CY + a / 2 + 2}Q${x + k * 5},${CY + a * 0.75} ${x},${CY + a - 3}M${x},${CY - a / 2 + 3}Q${x + k * 6},${CY} ${x},${CY + a / 2 - 3}`;
    return R(x1, CY - a, x2 - x1, 2 * a) + Ln(x1, CY - a / 2, x2, CY - a / 2) + Ln(x1, CY + a / 2, x2, CY + a / 2) + P(arcs(x1, 1) + arcs(x2, -1), 't');
  };

  const inset = kind => {
    const cx = 48, cy = 46, s = [];
    if (kind === 'hex') s.push(hexagon(cx, cy, 26), C(cx, cy, 22.5, 't'), C(cx, cy, 10, 't'), C(cx, cy, 8.5, 'h'));
    if (kind === 'flange') s.push(C(cx, cy, 27), hexagon(cx, cy, 20), C(cx, cy, 10, 't'));
    if (kind === 'ring') s.push(`<path class="o eo" d="M${cx - 26},${cy}a26 26 0 1 0 52 0a26 26 0 1 0 -52 0ZM${cx - 12},${cy}a12 12 0 1 1 24 0a12 12 0 1 1 -24 0Z"/>`);
    if (kind === 'split') s.push(`<path class="o eo" d="M${cx - 22},${cy}a22 22 0 1 0 44 0a22 22 0 1 0 -44 0ZM${cx - 13},${cy}a13 13 0 1 1 26 0a13 13 0 1 1 -26 0Z"/>`, R(cx - 2, cy + 11, 4, 13, 'gap'));
    s.push(`<text class="dt sm" x="${cx}" y="${cy + 40}" text-anchor="middle">End view</text>`);
    return `<g class="inset">${s.join('')}</g>`;
  };

  // each returns body markup g, axial extent x1..x2 for the m/h dimension, and the inset
  const N = {
    hex: () => ({ g: hexSide(150, 196, 46) + bore(150, 196), x1: 150, x2: 196, ins: 'hex', m: 'm' }),
    nylock: () => ({ g: hexSide(140, 180, 46) + P(`M180,${CY - 38}H194Q206,${CY - 38} 206,${CY - 26}V${CY + 26}Q206,${CY + 38} 194,${CY + 38}H180Z`) + Ln(184, CY - 30, 202, CY - 30, 'h') + Ln(184, CY + 30, 202, CY + 30, 'h') + bore(140, 206), x1: 140, x2: 206, ins: 'hex', m: 'h' }),
    flange: () => ({ g: hexSide(140, 178, 40) + P(`M178,${CY - 44}L194,${CY - 54}V${CY + 54}L178,${CY + 44}Z`) + bore(140, 194), x1: 140, x2: 194, ins: 'flange', m: 'h' }),
    wing: () => {
      const wing = s => P(`M168,${CY + s * 22}C150,${CY + s * 48} 138,${CY + s * 76} 154,${CY + s * 82}C172,${CY + s * 88} 192,${CY + s * 62} 198,${CY + s * 24}Z`);
      return { g: wing(-1) + wing(1) + P(`M160,${CY - 22}H204L212,${CY - 28}V${CY + 28}L204,${CY + 22}H160Z`) + bore(160, 212), x1: 160, x2: 212, m: 'h', ext: 88 };
    },
    flatwasher: () => ({ g: R(174, CY - 40, 10, 80) + Ln(174, CY - r - 1, 184, CY - r - 1, 'h') + Ln(174, CY + r + 1, 184, CY + r + 1, 'h'), x1: 174, x2: 184, ins: 'ring', m: 't' }),
    springwasher: () => ({ g: P(`M172,${CY - 38}H182L185,${CY - 2}H175Z`) + P(`M175,${CY + 2}H185L188,${CY + 38}H178Z`) + Ln(174, CY - r, 186, CY - r, 'h') + Ln(176, CY + r, 188, CY + r, 'h'), x1: 172, x2: 188, ins: 'split', m: 't' })
  };

  const dims = (x1, x2, ml, dl) => {
    const y = 176, xd = Math.max(x2, 214) + 24;
    return `<g class="dims">${Ln(x1, CY + 50, x1, y + 5, 'ex')}${Ln(x2, CY + 50, x2, y + 5, 'ex')}${Ln(x1, y, x2, y, 'dm')}
      <text class="dt" x="${x2 + 10}" y="${y + 4}">${ml}</text>
      ${Ln(x2 + 4, CY - r, xd + 4, CY - r, 'ex')}${Ln(x2 + 4, CY + r, xd + 4, CY + r, 'ex')}${Ln(xd, CY - r, xd, CY + r, 'dm')}
      <text class="dt" x="${xd + 7}" y="${CY + 4}">${dl}</text></g>`;
  };

  window.ALYdraw = function (fam, type, o = {}) {
    if (fam !== 'nuts') return base(fam, type, o);
    const fn = N[type];
    if (!fn) return '';
    const s = fn();
    const ins = o.inset === false || !s.ins ? '' : inset(s.ins);
    const dm = o.nodim ? '' : dims(s.x1, s.x2, s.m, o.d || 'd');
    // thumbnails (no dimensions) enlarge the part so it reads at the same size as the other families
    // capped so the tallest part (ext = half-height from the centre line) still fits inside the 0-200 viewBox
    const k = Math.min(1.6, 94 / (s.ext || 56));
    const body = o.nodim ? `<g transform="translate(180 ${CY}) scale(${k.toFixed(3)}) translate(-180 -${CY})">${s.g}</g>` : s.g;
    return `<svg viewBox="0 0 360 200" class="dwg" role="img" aria-label="${o.label || type} drawing"><line class="c" x1="${o.nodim ? 60 : 110}" y1="${CY}" x2="${o.nodim ? 300 : 250}" y2="${CY}"/>${body}${ins}${dm}</svg>`;
  };
})();
