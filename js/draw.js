/* Parametric technical drawings (side elevation) for every product type.
   ALYdraw(familyId, typeKey, {d:'M8', L:40, inset:true}) -> SVG markup.
   Shared gradients/patterns/markers live in the hidden <svg id="dwg-defs"> in index.html. */
(function () {
  const CY = 100, X0 = 120, XE = 290;
  const P = (d, c = 'o') => `<path class="${c}" d="${d}"/>`;
  const R = (x, y, w, h, c = 'o', rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''}/>`;
  const Ln = (x1, y1, x2, y2, c = 't') => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const C = (cx, cy, r, c = 'o') => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;

  // shank with optional chamfer at the right end
  const shank = (x1, x2, r, ch = 2.5) => P(`M${x1},${CY - r}H${x2 - ch}L${x2},${CY - r + ch}V${CY + r - ch}L${x2 - ch},${CY + r}H${x1}Z`);
  // stepped profile [[x1,x2,r],...]
  const prof = (st) => {
    let top = `M${st[0][0]},${CY - st[0][2]}`;
    st.forEach(([a, b, r], i) => { if (i) top += `V${CY - r}`; top += `H${b}`; });
    const last = st[st.length - 1];
    let d = top + `V${CY + last[2]}`;
    for (let i = st.length - 1; i >= 0; i--) { const [a, , r] = st[i]; d += `V${CY + r}H${a}`; }
    return P(d + 'Z');
  };
  const thread = (x1, x2, r, p = 6) => {
    let s = Ln(x1, CY - r * 0.8, x2, CY - r * 0.8, 't th') + Ln(x1, CY + r * 0.8, x2, CY + r * 0.8, 't th');
    for (let x = x1 + 2; x < x2 - p * 0.5; x += p) s += Ln(x, CY - r, x + p * 0.5, CY + r, 't th');
    return s;
  };
  const knurl = (x1, x2, r) => R(x1, CY - r, x2 - x1, 2 * r, 'kn');
  const hid = (x1, x2, r) => Ln(x1, CY - r, x2, CY - r, 'h') + Ln(x1, CY + r, x2, CY + r, 'h');
  const hatch = (x, y, w, h) => R(x, y, w, h, 'hx');
  const hexagon = (cx, cy, r, c) => P(Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z', c);

  // heads (extend left of X0)
  const H = {
    flat: (h = 9, a = 36) => R(X0 - h, CY - a, h, 2 * a),
    round: (rx = 26, a = 34) => P(`M${X0},${CY - a}A${rx} ${a} 0 0 0 ${X0},${CY + a}Z`),
    csk: (r, h = 17, a = 37) => P(`M${X0 - h},${CY - a}L${X0},${CY - r}V${CY + r}L${X0 - h},${CY + a}Z`),
    pan: (h = 20, a = 32) => P(`M${X0},${CY - a}H${X0 - h + 8}Q${X0 - h},${CY - a} ${X0 - h},${CY - a + 8}V${CY + a - 8}Q${X0 - h},${CY + a} ${X0 - h + 8},${CY + a}H${X0}Z`),
    cheese: (h = 24, a = 27) => P(`M${X0},${CY - a}H${X0 - h + 3}L${X0 - h},${CY - a + 3}V${CY + a - 3}L${X0 - h + 3},${CY + a}H${X0}Z`) + Ln(X0 - h, CY - 3, X0 - h + 9, CY - 3, 'h') + Ln(X0 - h, CY + 3, X0 - h + 9, CY + 3, 'h'),
    socket: (h = 30, a = 29) => P(`M${X0},${CY - a}H${X0 - h + 3}L${X0 - h},${CY - a + 3}V${CY + a - 3}L${X0 - h + 3},${CY + a}H${X0}Z`) + knurl(X0 - h + 4, X0 - 4, a - 0.5) + Ln(X0 - h, CY - 11, X0 - h + 16, CY - 11, 'h') + Ln(X0 - h, CY + 11, X0 - h + 16, CY + 11, 'h') + P(`M${X0 - h + 16},${CY - 11}L${X0 - h + 21},${CY}L${X0 - h + 16},${CY + 11}`, 'h'),
    hex: (h = 24, a = 38) => R(X0 - h, CY - a, h, 2 * a) + Ln(X0 - h, CY - a / 2, X0, CY - a / 2) + Ln(X0 - h, CY + a / 2, X0, CY + a / 2) + P(`M${X0 - h},${CY - a + 3}Q${X0 - h + 5},${CY - a * 0.75} ${X0 - h},${CY - a / 2 - 2}M${X0 - h},${CY + a / 2 + 2}Q${X0 - h + 5},${CY + a * 0.75} ${X0 - h},${CY + a - 3}M${X0 - h},${CY - a / 2 + 3}Q${X0 - h + 6},${CY} ${X0 - h},${CY + a / 2 - 3}`, 't'),
    carriage: (r) => P(`M${X0},${CY - 40}A18 40 0 0 0 ${X0},${CY + 40}Z`) + R(X0, CY - r - 2, 14, 2 * r + 4),
    flange: () => R(X0 - 30, CY - 32, 20, 64) + Ln(X0 - 30, CY - 16, X0 - 10, CY - 16) + Ln(X0 - 30, CY + 16, X0 - 10, CY + 16) + P(`M${X0 - 10},${CY - 44}L${X0},${CY - 40}V${CY + 40}L${X0 - 10},${CY + 44}Z`)
  };

  // end-view inset
  const inset = (kind) => {
    const cx = 48, cy = 46, s = [];
    if (kind === 'hexhead') { s.push(hexagon(cx, cy, 26), C(cx, cy, 22.5, 't')); }
    else if (kind === 'flange') { s.push(C(cx, cy, 27), hexagon(cx, cy, 20), C(cx, cy, 17, 't')); }
    else { s.push(C(cx, cy, 25)); }
    if (kind === 'slot') s.push(R(cx - 21, cy - 3, 42, 6, 'dr'));
    if (kind === 'phillips') s.push(P(`M${cx - 13},${cy - 3}H${cx - 3}V${cy - 13}H${cx + 3}V${cy - 3}H${cx + 13}V${cy + 3}H${cx + 3}V${cy + 13}H${cx - 3}V${cy + 3}H${cx - 13}Z`, 'dr'));
    if (kind === 'hex') s.push(hexagon(cx, cy, 10, 'dr'));
    s.push(`<text class="dt sm" x="${cx}" y="${cy + 40}" text-anchor="middle">End view</text>`);
    return `<g class="inset">${s.join('')}</g>`;
  };

  const dims = (x1, x2, r, dl, ll, top) => {
    const y = 176, xd = x2 + 20;
    return `<g class="dims">${Ln(x1, CY + r + 6, x1, y + 5, 'ex')}${Ln(x2, CY + r + 6, x2, y + 5, 'ex')}${Ln(x1, y, x2, y, 'dm')}
      <text class="dt" x="${(x1 + x2) / 2}" y="${y - 6}" text-anchor="middle">${ll}</text>
      ${Ln(x2 + 4, CY - r, xd + 4, CY - r, 'ex')}${Ln(x2 + 4, CY + r, xd + 4, CY + r, 'ex')}${Ln(xd, CY - r, xd, CY + r, 'dm')}
      <text class="dt" x="${xd + 7}" y="${CY + 4}">${dl}</text></g>`;
  };

  const F = {}; // family -> type -> fn(r) returns {g, x1, x2, r(dim), ins}

  F.rivets = {
    'semi-hollow': r => ({ g: H.round() + shank(X0, XE, r) + hid(XE - 62, XE, r * 0.55) + P(`M${XE - 62},${CY - r * 0.55}L${XE - 72},${CY}L${XE - 62},${CY + r * 0.55}`, 'h'), x1: X0 }),
    hollow: r => ({ g: H.flat() + shank(X0, XE, r) + hid(X0 - 9, XE, r * 0.55), x1: X0 }),
    solid: r => ({ g: H.round() + shank(X0, XE, r), x1: X0 }),
    pop: r => ({
      g: H.round(20, 35)
        + shank(X0, 224, r, 2)
        + hid(X0 - 8, 224, 5.5)
        + P(`M224,${CY - 9}Q235,${CY - 9} 235,${CY}Q235,${CY + 9} 224,${CY + 9}Z`)
        + shank(235, XE, 5.5, 1.5)
        + Ln(252, CY - 5.5, 255, CY - 3, 't')
        + Ln(252, CY + 5.5, 255, CY + 3, 't'),
      x1: X0,
      lx2: 224
    }),
    stepped: r => ({ g: H.flat() + prof([[X0, X0 + 90, r], [X0 + 90, XE, r * 0.62]]), x1: X0, dr: r * 0.62 }),
    shoulder: r => ({ g: H.round() + prof([[X0, X0 + 70, r * 1.35], [X0 + 70, XE, r * 0.7]]), x1: X0, dr: r * 0.7 }),
    flat: r => ({ g: H.flat() + shank(X0, XE, r) + hid(XE - 50, XE, r * 0.5), x1: X0 }),
    round: r => ({ g: H.round() + shank(X0, XE, r), x1: X0 }),
    csk: r => ({ g: H.csk(r) + shank(X0, XE, r), x1: X0 }),
    special: r => ({ g: H.flat(11, 38) + prof([[X0, X0 + 110, r], [X0 + 110, X0 + 122, r * 0.72], [X0 + 122, XE, r]]) + knurl(X0 + 12, X0 + 70, r) + hid(XE - 40, XE, r * 0.5), x1: X0 }),
    custom: r => ({ g: H.csk(r) + prof([[X0, X0 + 100, r], [X0 + 100, XE, r * 0.66]]) + Ln(XE - 34, CY - r * 0.66, XE - 34, CY + r * 0.66, 'h') + Ln(XE - 26, CY - r * 0.66, XE - 26, CY + r * 0.66, 'h'), x1: X0, dr: r * 0.66 })
  };

  const thr = (x1, r, p) => shank(x1, XE, r) + thread(x1 + 4, XE - 2, r, p);
  const tapThr = (x1, r, p = 9) => P(`M${x1},${CY - r}H${XE - 32}L${XE},${CY}L${XE - 32},${CY + r}H${x1}Z`) + thread(x1 + 4, XE - 28, r, p) + Ln(XE - 28, CY - r * 0.78, XE - 10, CY + r * 0.12, 't th');
  const woodThr = (x1, r) => P(`M${x1},${CY - r}H${XE - 36}L${XE},${CY}L${XE - 36},${CY + r}H${x1}Z`) + thread(x1 + 52, XE - 32, r, 10) + Ln(XE - 32, CY - r * 0.78, XE - 11, CY + r * 0.12, 't th');
  const sdsThr = (x1, r) => P(`M${x1},${CY - r}H${XE - 34}L${XE - 28},${CY - r * 0.65}H${XE - 16}L${XE},${CY}L${XE - 16},${CY + r * 0.65}H${XE - 28}L${XE - 34},${CY + r}H${x1}Z`) + thread(x1 + 4, XE - 36, r, 7) + Ln(XE - 28, CY - r * 0.65, XE - 14, CY, 't') + Ln(XE - 28, CY + r * 0.65, XE - 14, CY, 't') + Ln(XE - 28, CY, XE, CY, 't');
  F.screws = {
    'selftap-pan': r => ({ g: H.pan() + tapThr(X0, r), x1: X0, ins: 'phillips' }),
    'selftap-csk': r => ({ g: H.csk(r) + tapThr(X0, r), x1: X0 - 17, ins: 'phillips' }),
    'selftap-hex': r => ({ g: H.hex() + tapThr(X0, r), x1: X0, ins: 'hexhead' }),
    'wood-csk': r => ({ g: H.csk(r) + woodThr(X0, r), x1: X0 - 17, ins: 'phillips' }),
    'wood-pan': r => ({ g: H.pan() + woodThr(X0, r), x1: X0, ins: 'phillips' }),
    pan: r => ({ g: H.pan() + thr(X0, r), x1: X0, ins: 'phillips' }),
    flat: r => ({ g: H.csk(r) + thr(X0, r), x1: X0 - 17, ins: 'phillips' }),
    round: r => ({ g: H.round(24, 33) + thr(X0, r), x1: X0, ins: 'slot' }),
    cheese: r => ({ g: H.cheese() + thr(X0, r), x1: X0, ins: 'slot' }),
    slotted: r => ({ g: H.cheese() + thr(X0, r), x1: X0, ins: 'slot' }),
    phillips: r => ({ g: H.pan() + thr(X0, r), x1: X0, ins: 'phillips' }),
    allen: r => ({ g: H.socket() + thr(X0, r), x1: X0, ins: 'hex' }),
    hexsocket: r => ({ g: shank(84, XE, r) + thread(88, XE - 2, r) + Ln(84, CY - 7, 100, CY - 7, 'h') + Ln(84, CY + 7, 100, CY + 7, 'h') + P(`M${XE},${CY - 8}L${XE - 5},${CY}L${XE},${CY + 8}`, 't'), x1: 84, ins: 'hex' }),
    spl: r => ({ g: H.pan() + tapThr(X0, r), x1: X0, ins: 'phillips' }),
    'sds-hex': r => ({ g: H.flange() + sdsThr(X0, r), x1: X0, ins: 'flange' }),
    'sds-csk': r => ({ g: H.csk(r) + sdsThr(X0, r), x1: X0 - 17, ins: 'phillips' })
  };

  const bshank = (x1, r) => shank(x1, XE, r) + thread(x1 + 90, XE - 2, r, 7) + Ln(x1 + 90, CY - r, x1 + 90, CY + r, 't');
  F.bolts = {
    hex: r => ({ g: H.hex() + bshank(X0, r), x1: X0, ins: 'hexhead' }),
    socket: r => ({ g: H.socket() + bshank(X0, r), x1: X0, ins: 'hex' }),
    carriage: r => ({ g: H.carriage(r) + bshank(X0, r), x1: X0 }),
    flange: r => ({ g: H.flange() + bshank(X0, r), x1: X0, ins: 'flange' }),
    ubolt: r => {
      const a = 12, o = 42, e = 300, sx = 160;
      let g = P(`M${e},${CY - o - a}H${sx}A${o + a} ${o + a} 0 0 0 ${sx},${CY + o + a}H${e}V${CY + o - a}H${sx}A${o - a} ${o - a} 0 0 1 ${sx},${CY - o + a}H${e}Z`);
      for (let x = 232; x < e - 4; x += 7) { g += Ln(x, CY - o - a, x + 3.5, CY - o + a, 't th') + Ln(x, CY + o - a, x + 3.5, CY + o + a, 't th'); }
      g += Ln(sx - o, 40, sx - o, 160, 'c');
      return { g, x1: sx - o - a, x2: e, custom: `<g class="dims">${Ln(e + 4, CY - o - a, e + 24, CY - o - a, 'ex')}${Ln(e + 4, CY - o + a, e + 24, CY - o + a, 'ex')}${Ln(e + 20, CY - o - a, e + 20, CY - o + a, 'dm')}</g>`, dy: CY - o, dr: a };
    },
    eye: r => ({ g: P(`M44,${CY}a40 40 0 1 0 80 0a40 40 0 1 0 -80 0ZM60,${CY}a24 24 0 1 1 48 0a24 24 0 1 1 -48 0Z`, 'o eo') + R(122, CY - r - 3, 10, 2 * r + 6) + shank(132, XE, r) + thread(150, XE - 2, r, 7), x1: 44 }),
    stud: r => ({ g: shank(70, XE, r) + P(`M70,${CY - r}l-0,0`, 't') + thread(74, 160, r, 7) + thread(214, XE - 2, r, 7), x1: 70 }),
    anchor: r => ({ g: shank(100, XE, r * 0.72) + thread(104, 150, r * 0.72, 6) + hexagonSide(86, 106, 30) + R(106, CY - 34, 6, 68) + P(`M150,${CY - r}H258L${XE},${CY - r * 0.72 - 6}V${CY + r * 0.72 + 6}L258,${CY + r}H150Z`) + Ln(190, CY - r, 240, CY - r * 0.2, 't') + Ln(190, CY + r, 240, CY + r * 0.2, 't'), x1: 86 }),
    custom: r => ({ g: H.hex() + prof([[X0, X0 + 40, r], [X0 + 40, X0 + 80, r * 0.78], [X0 + 80, XE, r]]) + thread(X0 + 84, XE - 2, r, 7) + Ln(XE - 22, CY - r, XE - 22, CY + r, 'h') + Ln(XE - 14, CY - r, XE - 14, CY + r, 'h'), x1: X0, ins: 'hexhead' })
  };
  function hexagonSide(x1, x2, a) { return R(x1, CY - a, x2 - x1, 2 * a) + Ln(x1, CY - a / 2, x2, CY - a / 2) + Ln(x1, CY + a / 2, x2, CY + a / 2); }

  F.turned = {
    bush: r => ({ g: prof([[80, 104, 44], [104, XE, 30]]) + hatch(80, CY - 44, 24, 27) + hatch(104, CY - 30, XE - 104, 13) + Ln(80, CY - 17, XE, CY - 17, 'o0') + Ln(80, CY + 17, XE, CY + 17, 'h'), x1: 80, dr: 30 }),
    spacer: r => ({ g: shank(96, XE, 32, 0) + hatch(96, CY - 32, XE - 96, 12) + Ln(96, CY - 20, XE, CY - 20, 'o0') + Ln(96, CY + 20, XE, CY + 20, 'h'), x1: 96, dr: 32 }),
    shaft: r => ({ g: prof([[60, 96, 13], [96, 126, 18], [126, 236, 24], [236, 250, 19], [250, 272, 24], [272, XE, 15]]) + R(150, CY - 5, 62, 10, 't kw', 5) + thread(62, 94, 13, 5), x1: 60, dr: 24 }),
    pin: r => ({ g: R(70, CY - 24, 12, 48) + shank(82, XE, 14, 3) + Ln(XE - 22, CY - 14, XE - 22, CY + 14, 'h') + Ln(XE - 14, CY - 14, XE - 14, CY + 14, 'h'), x1: 70, dr: 14 }),
    insert: r => ({ g: prof([[110, 250, 28], [250, 266, 23]]) + knurl(114, 246, 27.5) + hid(110, 266, 13) + hid(110, 266, 16), x1: 110, dr: 28 }),
    tstud: r => ({ g: shank(66, 160, 15, 0) + hexagonSide(160, 190, 30) + prof([[190, 214, 18], [214, XE, 15]]) + thread(68, 158, 15, 6) + thread(216, XE - 2, 15, 6), x1: 66, dr: 15 }),
    connector: r => ({ g: P(`M60,${CY - 12}L76,${CY - 16}V${CY - 12}L92,${CY - 16}V${CY - 12}L110,${CY - 16}V${CY + 16}L92,${CY + 12}V${CY + 16}L76,${CY + 12}V${CY + 16}L60,${CY + 12}Z`) + hexagonSide(110, 150, 32) + shank(150, 270, 20) + thread(154, 268, 20, 6) + hid(60, 270, 8), x1: 60, x2: 270, dr: 20 }),
    cnc: r => ({ g: prof([[60, 106, 36], [106, 116, 26], [116, 180, 30], [180, 190, 23], [190, 250, 30], [250, XE, 17]]) + knurl(62, 104, 35.5) + thread(192, 248, 30, 6) + hid(250, XE, 8), x1: 60, dr: 30 })
  };

  window.ALYdraw = function (fam, type, o = {}) {
    const fn = (F[fam] || {})[type];
    if (!fn) return '';
    const r = 17;
    const s = fn(r);
    const x2 = s.x2 || XE, lx2 = s.lx2 || x2, dr = s.dr || r;
    const dl = o.d || 'd', ll = o.L ? `L ${o.L}` : 'L';
    let dm;
    if (s.custom) dm = s.custom + `<text class="dt" x="${x2 + 27}" y="${s.dy + 4}">${dl}</text>` + `<g class="dims">${Ln(s.x1, 160, s.x1, 181, 'ex')}${Ln(x2, 160, x2, 181, 'ex')}${Ln(s.x1, 176, x2, 176, 'dm')}<text class="dt" x="${(s.x1 + x2) / 2}" y="170" text-anchor="middle">${ll}</text></g>`;
    else if (lx2 !== x2) {
      const y = 176, xd = x2 + 20;
      dm = `<g class="dims">${Ln(s.x1, CY + dr + 6, s.x1, y + 5, 'ex')}${Ln(lx2, CY + dr + 6, lx2, y + 5, 'ex')}${Ln(s.x1, y, lx2, y, 'dm')}
        <text class="dt" x="${(s.x1 + lx2) / 2}" y="${y - 6}" text-anchor="middle">${ll}</text>
        ${Ln(x2 + 4, CY - dr, xd + 4, CY - dr, 'ex')}${Ln(x2 + 4, CY + dr, xd + 4, CY + dr, 'ex')}${Ln(xd, CY - dr, xd, CY + dr, 'dm')}
        <text class="dt" x="${xd + 7}" y="${CY + 4}">${dl}</text></g>`;
    }
    else dm = dims(s.x1, x2, dr, dl, ll);
    const ins = o.inset === false || !s.ins ? '' : inset(s.ins);
    return `<svg viewBox="0 0 360 200" class="dwg" role="img" aria-label="${o.label || type} drawing"><line class="c" x1="22" y1="${CY}" x2="${x2 + 14}" y2="${CY}"/>${s.g}${ins}${o.nodim ? '' : dm}</svg>`;
  };
})();
