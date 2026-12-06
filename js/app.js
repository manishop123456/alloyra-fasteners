{
const D = window.ALY, draw = window.ALYdraw;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fam = id => D.products.find(p => p.id === id);
const typ = (p, k) => p.types.find(t => t.k === k) || p.types[0];
const dLab = (p, d, t) => {
  const k = (t && (t.sizeKind || (p.categories && p.categories[t.g] && p.categories[t.g].sizeKind))) || p.sizeKind;
  if (k === 'M') return 'M' + d;
  if (k === 'ST') return 'ST' + d;
  if (k === 'G') return ({ 2.9: 'No. 4', 3.5: 'No. 6', 4.2: 'No. 8', 4.8: 'No. 10', 5.5: 'No. 12', 6.3: 'No. 14' })[d] || ('Ø' + d);
  return 'Ø' + d;
};
const catCfg = (p, t) => (p.categories && t && p.categories[t.g]) || {};
const activeDias = (p, t) => (t && t.dias) || catCfg(p, t).dias || p.dias;
const activeLens = (p, t) => (t && t.lens) || catCfg(p, t).lens || p.lens;
const activeDim = (p, t) => (t && t.dim) || catCfg(p, t).dim || p.dim;
const activeSizeKind = (p, t) => (t && t.sizeKind) || catCfg(p, t).sizeKind || p.sizeKind;
const isSS = v => /^SS\b|stainless/i.test(String(v || '').trim());
const store = { get(k, f) { try { const v = localStorage.getItem('aly-' + k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }, set(k, v) { try { localStorage.setItem('aly-' + k, JSON.stringify(v)); } catch (e) {} } };
const DEF = { rivets: ['semi-hollow', 4, 12], screws: ['pan', 5, 20], bolts: ['hex', 12, 60], nuts: ['hex', 10, 0], turned: ['shaft', 20, 100] };
const C = D.contact;

/* ---------- shared state per "host" (a mounted configurator) ---------- */
const hosts = {};
let hostSeq = 0;
function newState(pid, tk) {
  const p = fam(pid), def = DEF[pid], t = typ(p, tk || def[0]);
  const specA = p.specs.find(s => s.l === p.sel.a), specB = p.specs.find(s => s.l === p.sel.b);
  const dias = activeDias(p, t), lens = activeLens(p, t);
  const d = dias.includes(def[1]) ? def[1] : dias[0];
  const L = p.noLen ? 0 : (lens.includes(def[2]) ? def[2] : lens[0]);
  const a = specA.v[0], b = (specB.l === 'Finish' && isSS(a)) ? 'Natural' : specB.v[0];
  return { p: pid, t: t.k, d, L, a, b };
}
function mountHost(el, st) { const id = 'h' + (++hostSeq); hosts[id] = { st, prevFinish: st.b }; el.dataset.host = id; renderHost(id); return id; }
function renderHost(id, focusId) {
  const el = document.querySelector(`[data-host="${id}"]`); if (!el) return;
  el.innerHTML = detailView(hosts[id].st);
  if (focusId) { const f = el.querySelector(`select[data-k="${focusId}"]`); if (f) f.focus(); }
}
const code = st => { const p = fam(st.p), t = typ(p, st.t); return `ALY-${p.code}-${t.k.replace(/[^a-z]/g, '').slice(0, 4).toUpperCase()}-${dLab(p, st.d, t).replace('Ø', 'D').replace(/[^A-Za-z0-9.]/g, '')}${p.noLen ? '' : 'x' + st.L}-${String(st.a).replace(/\s/g, '').toUpperCase()}`; };
const sel = (k, label, vals, cur, fmt = v => v, extra = '') => `<label class="fld">${label}<select data-k="${k}">${vals.map(v => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(fmt(v))}</option>`).join('')}</select>${extra}</label>`;
const chips = vals => `<div class="chips">${vals.map(v => `<span>${esc(v)}</span>`).join('')}</div>`;

function sizeTable(p, d, t) {
  const dl = dLab(p, d, t);
  const one = (s, hl) => `<div class="scroll tbl-wrap"><table class="tbl"><caption>${esc(s.caption)}</caption><thead><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr${hl && (r[0] === String(d) || r[0] === 'M' + d || r[0] === dl) ? ' class="on"' : ''}>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const custom = (t && t.sizes) || catCfg(p, t).sizes;
  if (custom) return one(custom, true);
  return one(p.sizes, true) + (p.sizes2 ? one(p.sizes2) : '');
}
function controls(st) {
  const p = fam(st.p), t = typ(p, st.t);
  const A = p.specs.find(s => s.l === p.sel.a), B = p.specs.find(s => s.l === p.sel.b);
  const dias = activeDias(p, t), lens = activeLens(p, t);
  const dFmt = activeSizeKind(p, t) === 'G' ? (v => `${dLab(p, v, t)} (${v} mm)`) : (v => dLab(p, v, t));
  const ssNoPlate = B.l === 'Finish' && isSS(st.a);
  const bField = ssNoPlate
    ? `<label class="fld fld-dis">${esc(B.l.replace(/s$/, ''))}<select data-k="b" disabled><option value="Natural" selected>Plain / self-colour</option></select><small class="fld-note">Not applicable — stainless steel is used in its natural finish</small></label>`
    : sel('b', B.l.replace(/s$/, ''), B.v, st.b);
  return `<div class="ctl">
    ${sel('d', activeDim(p, t), dias, st.d, dFmt)}
    ${p.noLen ? '' : sel('L', 'Length (mm)', lens, st.L)}
    ${sel('a', A.l.replace(/s$/, ''), A.v, st.a)}
    ${bField}
  </div>`;
}
function addBlock(st) {
  return `<div class="codebox"><span>Part reference</span><code>${code(st)}</code></div>
  <button class="btn btn-blue wide" data-act="add">Add to enquiry list</button>`;
}
function dwg(st) { const p = fam(st.p), t = typ(p, st.t); return draw(p.id, t.k, { d: dLab(p, st.d, t), L: p.noLen ? undefined : st.L, label: t.n }); }

function detailView(st) {
  const p = fam(st.p), t = typ(p, st.t);
  const groups = [...new Set(p.types.map(x => x.g))];
  const typePicker = p.catTabs
    ? `<h4 class="det-h">Select screw category &amp; style</h4>
       <div class="cat-tabs" role="tablist" aria-label="Screw categories">${groups.map(g => {
         const count = p.types.filter(x => x.g === g).length;
         const on = g === t.g;
         return `<button type="button" role="tab" class="cat-tab${on ? ' on' : ''}" data-act="cat" data-cat="${esc(g)}" aria-selected="${on}">${esc(g)} <span>(${count})</span></button>`;
       }).join('')}</div>
       <div class="tiles">${p.types.filter(x => x.g === t.g).map(x => tile(p, x, x.k === t.k)).join('')}</div>`
    : `<h4 class="det-h">All ${esc(p.one)} styles</h4>
       ${groups.map(g => `<div class="tgroup"><span class="tg-l">${esc(g)}</span><div class="tiles">${p.types.filter(x => x.g === g).map(x => tile(p, x, x.k === t.k)).join('')}</div></div>`).join('')}`;
  return `<div class="det">
    <div class="det-fig"><div class="paper">${dwg(st)}</div></div>
    <div class="det-info">
      <p class="tag">${esc(p.name)} · ${esc(t.g)}</p>
      <h3>${esc(t.n)}</h3>
      <p>${esc(t.d)}</p>
      ${controls(st)}
      ${addBlock(st)}
    </div>
  </div>
  ${typePicker}
  <div class="det-cols">
    <div><h4 class="det-h">Standard sizes</h4>${sizeTable(p, st.d, t)}</div>
    <div><h4 class="det-h">Materials &amp; specifications</h4>${p.specs.map(s => `<div class="spec"><span>${esc(s.l)}</span>${chips(s.v)}</div>`).join('')}
      <h4 class="det-h">Typical applications</h4><ul class="apps">${p.apps.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
  </div>`;
}
function tile(p, t, on) {
  return `<button class="tile${on ? ' on' : ''}" data-act="type" data-p="${p.id}" data-t="${t.k}" aria-pressed="${on}">
    <span class="tile-d">${draw(p.id, t.k, { nodim: true, inset: false, label: t.n })}</span><span class="tile-n">${esc(t.n)}</span></button>`;
}

/* ---------- products page: catalogue cards (layout A) ---------- */
const mount = $('#productsMount');
function renderCatalogue() {
  mount.innerHTML = `<div class="la">${D.products.map((p, i, all) => {
    const dt = DEF[p.id];
    const minis = p.types.filter(t => t.k !== dt[0]).slice(0, 3);
    // the odd last card spans the full row; fill its text column with the styles not already drawn
    const wide = i === all.length - 1 && all.length % 2 === 1;
    const rest = wide ? p.types.filter(t => t.k !== dt[0] && !minis.includes(t)).slice(0, 4) : [];
    const gallery = rest.length ? `<div class="la-gallery">${rest.map(t => `<figure><span class="la-gd">${draw(p.id, t.k, { nodim: true, inset: false, label: t.n })}</span><figcaption>${esc(t.n)}</figcaption></figure>`).join('')}</div>` : '';
    return `<article class="la-card" id="${p.id}">
      <button class="la-hit" data-act="open" data-p="${p.id}" aria-label="View ${esc(p.name)} range"></button>
      <div class="la-fig"><div class="la-minis">${minis.map(t => `<span>${draw(p.id, t.k, { nodim: true, inset: false })}</span>`).join('')}</div><div class="la-dwg">${draw(p.id, dt[0], { d: dLab(p, dt[1]), L: p.noLen ? undefined : dt[2], inset: false })}</div></div>
      <div class="la-body"><div class="la-top"><h3>${esc(p.name)}</h3><span class="count">${p.types.length} styles</span></div>
        <p>${esc(p.short)}</p>
        <div class="chips">${p.catTabs ? [...new Set(p.types.map(t => t.g))].map(g => `<span>${esc(g)}</span>`).join('') : `${p.types.slice(0, 5).map(t => `<span>${esc(t.n)}</span>`).join('')}${p.types.length > 5 ? `<span class="more">+${p.types.length - 5}</span>` : ''}`}</div>
        ${gallery}<span class="la-go">View full range <i aria-hidden="true">→</i></span></div>
    </article>`;
  }).join('')}</div>`;
}

/* ---------- drawer ---------- */
const drawer = $('#drawer'), scrim = $('#scrim');
let lastFocus = null;
function openDrawer(pid, tk) {
  const p = fam(pid); if (!p) return;
  lastFocus = document.activeElement;
  drawer.className = 'drawer side';
  drawer.innerHTML = `<div class="dr-head"><div class="dr-ph">${draw(p.id, DEF[p.id][0], { nodim: true, inset: false })}</div><div><p class="tag">Product range</p><h2>${esc(p.name)}</h2><p>${esc(p.intro)}</p></div><button class="x" data-act="close" aria-label="Close">×</button></div><div class="dr-host"></div>`;
  drawer.setAttribute('aria-label', p.name);
  mountHost($('.dr-host', drawer), newState(pid, tk));
  drawer.hidden = scrim.hidden = false;
  document.body.classList.add('lock');
  requestAnimationFrame(() => { drawer.classList.add('in'); scrim.classList.add('in'); $('.x', drawer).focus(); });
}
function closeDrawer() {
  drawer.classList.remove('in'); scrim.classList.remove('in'); document.body.classList.remove('lock');
  setTimeout(() => { drawer.hidden = scrim.hidden = true; drawer.innerHTML = ''; }, 250);
  if (lastFocus) lastFocus.focus();
  if (fam(location.hash.slice(1))) history.replaceState(null, '', location.pathname + location.search);
}

/* ---------- enquiry basket ---------- */
let basket = store.get('basket', []);
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('in'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('in'), 2200); };
function addToBasket(st) {
  const p = fam(st.p), t = typ(p, st.t), c = code(st);
  const B = p.specs.find(s => s.l === p.sel.b);
  const bVal = (B && B.l === 'Finish' && isSS(st.a)) ? 'Plain / self-colour' : st.b;
  const title = (p.id === 'nuts' || t.n.toLowerCase().includes(p.one)) ? t.n : `${t.n} ${p.one}`;
  const ex = basket.find(i => i.code === c);
  if (ex) ex.qty = ex.qty || ''; else basket.push({ code: c, title, spec: `${dLab(p, st.d, t)}${p.noLen ? '' : ` × ${st.L} mm`} · ${st.a} · ${bVal}`, qty: '' });
  saveBasket(); toast(`Added ${t.n} to your enquiry list`);
}
function saveBasket() { store.set('basket', basket); renderBasket(); }
function renderBasket() {
  const btn = $('#basketBtn');
  btn.hidden = !basket.length; $('#basketCount').textContent = basket.length;
  $('#basketItems').innerHTML = basket.length ? basket.map((i, n) => `<div class="bi"><div><b>${esc(i.title)}</b><span>${esc(i.spec)}</span><code>${esc(i.code)}</code></div>
    <label class="bq">Qty<input inputmode="numeric" data-q="${n}" value="${esc(i.qty)}" placeholder="pcs"></label><button class="rm" data-rm="${n}" aria-label="Remove ${esc(i.title)}">Remove</button></div>`).join('')
    : '<p class="empty">No parts yet. Use "Add to enquiry list" in the catalogue.</p>';
  if (!basket.length) $('#basket').hidden = true;
}
function basketText() { return basket.map((i, n) => `${n + 1}. ${i.title}: ${i.spec} [${i.code}]${i.qty ? ' — qty ' + i.qty : ''}`).join('\n'); }
function fillFromBasket() {
  const m = $('#fMsg'); if (!m || !basket.length) return;
  m.value = (m.value.replace(/Parts requested:[\s\S]*$/, '').trim() + (m.value.trim() ? '\n\n' : '') + 'Parts requested:\n' + basketText()).trim();
}

/* ---------- events ---------- */
function syncDims(st) {
  const p = fam(st.p), t = typ(p, st.t), dias = activeDias(p, t), lens = activeLens(p, t);
  if (!dias.includes(st.d)) st.d = t.k === 'pop' ? 3.2 : (dias.includes(4.2) ? 4.2 : (dias[Math.min(2, dias.length - 1)] || dias[0]));
  if (!p.noLen && !lens.includes(st.L)) st.L = lens.includes(20) ? 20 : (lens.includes(19) ? 19 : (lens[Math.min(2, lens.length - 1)] || lens[0]));
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]');
  if (a) {
    const act = a.dataset.act, hostEl = a.closest('[data-host]'), h = hostEl && hosts[hostEl.dataset.host];
    if (act === 'open') openDrawer(a.dataset.p, a.dataset.t);
    else if (act === 'close') closeDrawer();
    else if (act === 'cat' && h) {
      const p = fam(h.st.p), first = p.types.find(x => x.g === a.dataset.cat);
      if (first) { h.st.t = first.k; syncDims(h.st); renderHost(hostEl.dataset.host); }
    }
    else if (act === 'type' && h) { h.st.t = a.dataset.t; syncDims(h.st); renderHost(hostEl.dataset.host); }
    else if (act === 'add' && h) addToBasket(h.st);
    return;
  }
  const rm = e.target.closest('[data-rm]'); if (rm) { basket.splice(+rm.dataset.rm, 1); saveBasket(); }
});
document.addEventListener('change', e => {
  const s = e.target.closest('select[data-k]'); if (!s) return;
  const hostEl = s.closest('[data-host]'); if (!hostEl) return;
  const h = hosts[hostEl.dataset.host], st = h.st, k = s.dataset.k;
  const p = fam(st.p), B = p.specs.find(sp => sp.l === p.sel.b);
  st[k] = (k === 'd' || k === 'L') ? +s.value : s.value;
  if (k === 'b' && !isSS(st.a)) h.prevFinish = st.b;
  if (k === 'a' && B.l === 'Finish') {
    if (isSS(st.a)) { if (st.b !== 'Natural') h.prevFinish = st.b; st.b = 'Natural'; }
    else st.b = (h.prevFinish && B.v.includes(h.prevFinish)) ? h.prevFinish : B.v[0];
  }
  renderHost(hostEl.dataset.host, k);
});
document.addEventListener('input', e => { const q = e.target.closest('[data-q]'); if (q) { basket[+q.dataset.q].qty = q.value; store.set('basket', basket); } });
scrim.addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!drawer.hidden) closeDrawer(); else $('#basket').hidden = true; } });
$('#basketBtn').addEventListener('click', () => { $('#basket').hidden = !$('#basket').hidden; });
$('#basketClose').addEventListener('click', () => { $('#basket').hidden = true; });
$('#basketGo').addEventListener('click', () => {
  $('#basket').hidden = true;
  if (!$('#rfq')) { store.set('prefill', true); location.href = 'contact.html'; return; }
  fillFromBasket();
  $('#rfq').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#fName').focus({ preventScroll: true }), 600);
});

/* ---------- nav ---------- */
const burger = $('#burger'), links = $('#links');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
const navEl = $('.nav');
const onScroll = () => navEl.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- home: hero drawing sheet ---------- */
if ($('#heroDwg')) {
  const HERO = D.products.map(p => ({ p, t: typ(p, DEF[p.id][0]), d: DEF[p.id][1], L: p.noLen ? undefined : DEF[p.id][2] }));
  let hi = 2, heroTimer;
  $('#heroTabs').innerHTML = HERO.map((h, i) => `<button role="tab" data-i="${i}">${esc(h.p.id === 'turned' ? 'Turned' : h.p.name)}</button>`).join('');
  const heroShow = i => {
    hi = i; const h = HERO[i], box = $('#heroDwg');
    box.classList.remove('draw'); void box.offsetWidth;
    box.innerHTML = draw(h.p.id, h.t.k, { d: dLab(h.p, h.d), L: h.L, label: h.t.n });
    box.classList.add('draw');
    $('#heroName').textContent = `${h.t.n} · ${h.p.name}`;
    $('#heroCode').textContent = `ALY-${h.p.code}-${dLab(h.p, h.d).replace('Ø', 'D')}${h.L ? 'x' + h.L : ''}`;
    $$('#heroTabs button').forEach((b, n) => b.setAttribute('aria-selected', n === i));
  };
  $('#heroTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { clearInterval(heroTimer); heroShow(+b.dataset.i); } });
  heroShow(hi);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = setInterval(() => heroShow((hi + 1) % HERO.length), 5000);
  const n = $('#statStyles'); if (n) n.textContent = D.products.reduce((s, p) => s + p.types.length, 0);
}

/* ---------- home: materials, finishes, product teaser ---------- */
const FIN_ICON = {
  Zinc: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/>',
  Nickel: '<path d="M12 3l2.2 6.8H21l-5.5 4 2.1 6.7L12 16.4 6.4 20.5l2.1-6.7L3 9.8h6.8z"/>',
  Black: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>',
  Natural: '<path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z"/>',
  Passivated: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
  HDG: '<path d="M3 15c2 0 2-1.5 4.5-1.5S9.5 15 12 15s2-1.5 4.5-1.5S18.5 15 21 15M3 19c2 0 2-1.5 4.5-1.5S9.5 19 12 19s2-1.5 4.5-1.5S18.5 19 21 19M12 3v8M9 8l3 3 3-3"/>'
};
if ($('#matGrid')) {
  $('#matGrid').innerHTML = D.materials.map(m => `<article class="mat"><div class="mat-h"><span class="sw" style="background:${m.sw}"></span><div><b>${esc(m.n)}</b><p>${esc(m.note)}</p></div></div>
    <table class="grades"><caption class="vh">${esc(m.n)} grades</caption><thead><tr><th>Grade</th><th>Typical use</th></tr></thead><tbody>${m.g.map(g => `<tr><td>${esc(g[0])}</td><td>${esc(g[1])}</td></tr>`).join('')}</tbody></table>
    <span class="used">Used for: ${D.products.filter(p => p.specs.some(s => s.l === 'Materials' && s.v.includes(m.k))).map(p => p.name).join(' · ')}</span></article>`).join('');
}
if ($('#finGrid')) {
  $('#finGrid').innerHTML = D.finishes.map(f => `<div class="fin"><span class="fin-sw" style="background:${f.sw}"><svg viewBox="0 0 24 24" aria-hidden="true">${FIN_ICON[f.k] || ''}</svg></span><b>${esc(f.n)}</b><p>${esc(f.note)}</p></div>`).join('');
}
if ($('#famGrid')) {
  $('#famGrid').innerHTML = D.products.map(p => `<a class="fam" href="products.html#${p.id}">
    <span class="fam-d">${draw(p.id, DEF[p.id][0], { nodim: true, inset: false, label: p.name })}</span>
    <b>${esc(p.name)}</b><span class="fam-s">${esc(p.short)}</span><span class="la-go">View range <i aria-hidden="true">→</i></span></a>`).join('');
}

/* ---------- products page ---------- */
if (mount) {
  renderCatalogue();
  const fromHash = () => { const id = location.hash.slice(1); if (fam(id)) openDrawer(id); };
  addEventListener('hashchange', fromHash); fromHash();
}

/* ---------- contact page ---------- */
if ($('#rfq')) {
  if (store.get('prefill', false)) { store.set('prefill', false); fillFromBasket(); }
  const f = id => $('#' + id).value.trim();
  // one summary used by both the email and the WhatsApp message
  const enquiry = () => {
    const interest = $$('#fInterest input:checked').map(i => i.value).join(', ');
    const phone = f('fPhone') ? '+91 ' + f('fPhone').replace(/^\+?91\s*/, '') : '';
    let msg = f('fMsg');
    if (basket.length && !/Parts requested:/.test(msg)) msg = (msg ? msg + '\n\n' : '') + 'Parts requested:\n' + basketText();
    const body = `Name: ${f('fName')}\nCompany: ${f('fCompany')}\nEmail: ${f('fEmail')}\nPhone: ${phone}\nProduct interest: ${interest}\n\n${msg}`;
    const who = f('fCompany') || f('fName');
    const subj = `Enquiry${who ? ' from ' + who : ''}${interest ? ' — ' + interest : ''}`;
    return { subj, body };
  };
  const waLink = () => { const q = enquiry(); return `https://wa.me/${C.phoneRaw}?text=${encodeURIComponent(q.subj + '\n\n' + q.body)}`; };
  const wa = $('#waSend');
  const syncWa = () => { if (wa) wa.href = waLink(); };
  $('#rfq').addEventListener('input', syncWa); $('#rfq').addEventListener('change', syncWa); syncWa();
  if (wa) wa.addEventListener('click', syncWa);
  $('#rfq').addEventListener('submit', e => {
    e.preventDefault();
    const bad = ['fName', 'fEmail'].filter(id => !f(id) || (id === 'fEmail' && !/^\S+@\S+\.\S+$/.test(f(id))));
    $$('#rfq input').forEach(i => i.classList.toggle('err', bad.includes(i.id)));
    if (bad.length) { $('#' + bad[0]).focus(); return; }
    const { subj, body } = enquiry();
    const mailto = `mailto:${C.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    const s = $('#sent'); s.hidden = false;
    s.innerHTML = `<p><b>Your email app should now open with the enquiry filled in.</b> If it didn't, use one of these:</p>
      <div class="send-row"><a class="btn btn-blue" href="${mailto}">Open email again</a>
      <a class="btn btn-wa" href="${waLink()}" target="_blank" rel="noopener">Send on WhatsApp</a>
      <button type="button" class="btn btn-ghost light" id="copyQ">Copy text</button></div>`;
    $('#copyQ').addEventListener('click', () => { navigator.clipboard.writeText(body).then(() => toast('Enquiry copied'), () => toast('Copy not allowed here. Select the text instead.')); });
    location.href = mailto;
  });
}

renderBasket();
}
