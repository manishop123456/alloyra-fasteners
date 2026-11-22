{
const D = window.ALY, draw = window.ALYdraw;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fam = id => D.products.find(p => p.id === id);
const typ = (p, k) => p.types.find(t => t.k === k) || p.types[0];
const dLab = (p, d) => (p.sizeKind === 'M' ? 'M' : 'Ø') + d;
const store = { get(k, f) { try { const v = localStorage.getItem('aly-' + k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }, set(k, v) { try { localStorage.setItem('aly-' + k, JSON.stringify(v)); } catch (e) {} } };
const DEF = { rivets: ['semi-hollow', 4, 12], screws: ['pan', 5, 20], bolts: ['hex', 12, 60], turned: ['shaft', 20, 100] };

/* ---------- shared state per "host" (a mounted configurator) ---------- */
const hosts = {};
let hostSeq = 0;
function newState(pid, tk) {
  const p = fam(pid), def = DEF[pid];
  const specA = p.specs.find(s => s.l === p.sel.a), specB = p.specs.find(s => s.l === p.sel.b);
  return { p: pid, t: tk || def[0], d: def[1], L: def[2], a: specA.v[0], b: specB.v[0] };
}
function mountHost(el, st, mode) { const id = 'h' + (++hostSeq); hosts[id] = { st, mode }; el.dataset.host = id; renderHost(id); return id; }
function renderHost(id, focusId) {
  const el = document.querySelector(`[data-host="${id}"]`); if (!el) return;
  const h = hosts[id];
  el.innerHTML = h.mode === 'builder' ? builderView(h.st) : detailView(h.st);
  if (focusId) { const f = el.querySelector(`select[data-k="${focusId}"]`); if (f) f.focus(); }
}
const code = st => { const p = fam(st.p), t = typ(p, st.t); return `ALY-${p.code}-${t.k.replace(/[^a-z]/g, '').slice(0, 4).toUpperCase()}-${dLab(p, st.d).replace('Ø', 'D')}x${st.L}-${String(st.a).replace(/\s/g, '').toUpperCase()}`; };
const sel = (k, label, vals, cur, fmt = v => v) => `<label class="fld">${label}<select data-k="${k}">${vals.map(v => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(fmt(v))}</option>`).join('')}</select></label>`;
const chips = vals => `<div class="chips">${vals.map(v => `<span>${esc(v)}</span>`).join('')}</div>`;

function sizeTable(p, d) {
  const one = (s, hl) => `<div class="scroll tbl-wrap"><table class="tbl"><caption>${esc(s.caption)}</caption><thead><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.rows.map(r => `<tr${hl && (r[0] === String(d) || r[0] === 'M' + d) ? ' class="on"' : ''}>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return one(p.sizes, true) + (p.sizes2 ? one(p.sizes2) : '');
}
function controls(st) {
  const p = fam(st.p);
  const A = p.specs.find(s => s.l === p.sel.a), B = p.specs.find(s => s.l === p.sel.b);
  return `<div class="ctl">
    ${sel('d', p.dim, p.dias, st.d, v => dLab(p, v))}
    ${sel('L', 'Length (mm)', p.lens, st.L)}
    ${sel('a', A.l.replace(/s$/, ''), A.v, st.a)}
    ${sel('b', B.l.replace(/s$/, ''), B.v, st.b)}
  </div>`;
}
function addBlock(st) {
  return `<div class="codebox"><span>Part reference</span><code>${code(st)}</code></div>
  <button class="btn btn-blue wide" data-act="add">Add to enquiry list</button>`;
}
function dwg(st, big) { const p = fam(st.p), t = typ(p, st.t); return draw(p.id, t.k, { d: dLab(p, st.d), L: st.L, label: t.n }); }

function detailView(st) {
  const p = fam(st.p), t = typ(p, st.t);
  const groups = [...new Set(p.types.map(x => x.g))];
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
  <h4 class="det-h">All ${esc(p.one)} styles</h4>
  ${groups.map(g => `<div class="tgroup"><span class="tg-l">${esc(g)}</span><div class="tiles">${p.types.filter(x => x.g === g).map(x => tile(p, x, x.k === t.k, 'type')).join('')}</div></div>`).join('')}
  <div class="det-cols">
    <div><h4 class="det-h">Standard sizes</h4>${sizeTable(p, st.d)}</div>
    <div><h4 class="det-h">Specifications</h4>${p.specs.map(s => `<div class="spec"><span>${esc(s.l)}</span>${chips(s.v)}</div>`).join('')}
      <h4 class="det-h">Typical applications</h4><ul class="apps">${p.apps.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
  </div>`;
}
function tile(p, t, on, act) {
  return `<button class="tile${on ? ' on' : ''}" data-act="${act}" data-p="${p.id}" data-t="${t.k}" aria-pressed="${on}">
    <span class="tile-d">${draw(p.id, t.k, { nodim: true, inset: false, label: t.n })}</span><span class="tile-n">${esc(t.n)}</span></button>`;
}

function builderView(st) {
  const p = fam(st.p), t = typ(p, st.t);
  const groups = [...new Set(p.types.map(x => x.g))];
  const row = p.sizes.rows.find(r => r[0] === String(st.d) || r[0] === 'M' + st.d);
  return `<div class="bld">
    <div class="bld-fams" role="tablist">${D.products.map(x => `<button role="tab" data-act="fam" data-p="${x.id}" aria-selected="${x.id === p.id}" class="${x.id === p.id ? 'on' : ''}">${esc(x.name)}<small>${x.types.length} styles</small></button>`).join('')}</div>
    <div class="bld-body">
      <div class="bld-types">${groups.map(g => `<p class="tg-l">${esc(g)}</p>${p.types.filter(x => x.g === g).map(x => `<button class="bt${x.k === t.k ? ' on' : ''}" data-act="type" data-t="${x.k}">${esc(x.n)}</button>`).join('')}`).join('')}</div>
      <div class="bld-fig">
        <div class="paper big">${dwg(st, true)}</div>
        <div class="bld-cap"><h3>${esc(t.n)}</h3><p>${esc(t.d)}</p></div>
      </div>
      <div class="bld-ctl">
        <h4>Configure</h4>
        ${controls(st)}
        ${row ? `<dl class="mini">${p.sizes.head.map((h, i) => `<dt>${esc(h)}</dt><dd>${esc(row[i])}</dd>`).join('')}</dl>` : ''}
        ${addBlock(st)}
      </div>
    </div>
    <details class="bld-more"><summary>Full size tables and specifications for ${esc(p.name.toLowerCase())}</summary>
      <div class="det-cols"><div>${sizeTable(p, st.d)}</div><div>${p.specs.map(s => `<div class="spec"><span>${esc(s.l)}</span>${chips(s.v)}</div>`).join('')}<h4 class="det-h">Typical applications</h4><ul class="apps">${p.apps.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div></div>
    </details>
  </div>`;
}

/* ---------- product layouts ---------- */
const mount = $('#productsMount');
function layoutA() {
  mount.innerHTML = `<div class="la">${D.products.map(p => {
    const dt = DEF[p.id];
    return `<article class="la-card">
      <button class="la-hit" data-act="open" data-p="${p.id}" aria-label="View ${esc(p.name)} range"></button>
      <div class="la-fig"><div class="la-minis">${p.types.filter(t => t.k !== dt[0]).slice(0, 3).map(t => `<span>${draw(p.id, t.k, { nodim: true, inset: false })}</span>`).join('')}</div><div class="la-dwg">${draw(p.id, dt[0], { d: dLab(p, dt[1]), L: dt[2], inset: false })}</div></div>
      <div class="la-body"><div class="la-top"><h3>${esc(p.name)}</h3><span class="count">${p.types.length} styles</span></div>
        <p>${esc(p.short)}</p>
        <div class="chips">${p.types.slice(0, 5).map(t => `<span>${esc(t.n)}</span>`).join('')}${p.types.length > 5 ? `<span class="more">+${p.types.length - 5}</span>` : ''}</div>
        <span class="la-go">View full range <i aria-hidden="true">→</i></span></div>
    </article>`;
  }).join('')}</div>`;
}
function layoutB() { mount.innerHTML = '<div class="lb" id="lbHost"></div>'; mountHost($('#lbHost'), newState('rivets'), 'builder'); }
function layoutC(open) {
  mount.innerHTML = `<div class="lc">${D.products.map(p => `<div class="lc-item${p.id === open ? ' open' : ''}" data-p="${p.id}">
    <button class="lc-row" data-act="acc" data-p="${p.id}" aria-expanded="${p.id === open}">
      <span class="lc-thumb">${draw(p.id, DEF[p.id][0], { nodim: true, inset: false })}</span>
      <span class="lc-t"><b>${esc(p.name)}</b><span>${esc(p.short)}</span></span>
      <span class="lc-meta">${p.specs.map(s => `<span><em>${esc(s.l)}</em>${s.v.length}</span>`).join('')}<span><em>Styles</em>${p.types.length}</span></span>
      <span class="chev" aria-hidden="true"></span>
    </button>
    <div class="lc-body">${p.id === open ? '<div class="lc-host"></div>' : ''}</div>
  </div>`).join('')}</div>`;
  if (open) { const h = $('.lc-item.open .lc-host'); mountHost(h, newState(open), 'detail'); }
}
function layoutD() {
  mount.innerHTML = `<div class="ld">${D.products.map(p => `<section class="ld-fam">
    <div class="ld-head"><div class="ld-photo">${draw(p.id, DEF[p.id][0], { nodim: true, inset: false })}</div>
      <div><h3>${esc(p.name)}</h3><p>${esc(p.intro)}</p><div class="ld-specs">${p.specs.map(s => `<span><em>${esc(s.l)}</em> ${s.v.map(esc).join(' · ')}</span>`).join('')}</div></div>
      <button class="btn btn-ghost" data-act="open" data-p="${p.id}">Full ${esc(p.name.toLowerCase())} range</button></div>
    <div class="ld-row scroll">${p.types.map(t => `<button class="ld-card" data-act="open" data-p="${p.id}" data-t="${t.k}">
      <span class="ld-dwg">${draw(p.id, t.k, { nodim: true, inset: false })}</span>
      <b>${esc(t.n)}</b><span>${esc(t.d)}</span><span class="la-go">Quick view <i aria-hidden="true">→</i></span></button>`).join('')}</div>
  </section>`).join('')}</div>`;
}
const LAYOUTS = { a: layoutA, b: layoutB, c: () => layoutC('rivets'), d: layoutD };
let layout = store.get('layout', 'a');
function setLayout(l) {
  layout = LAYOUTS[l] ? l : 'a'; store.set('layout', layout);
  $$('#layoutBtns button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === layout));
  mount.dataset.layout = layout; LAYOUTS[layout]();
}

/* ---------- drawer / modal ---------- */
const drawer = $('#drawer'), scrim = $('#scrim');
let lastFocus = null;
function openDrawer(pid, tk) {
  const p = fam(pid);
  lastFocus = document.activeElement;
  drawer.className = 'drawer ' + (layout === 'd' ? 'modal' : 'side');
  drawer.innerHTML = `<div class="dr-head"><div class="dr-ph">${draw(p.id, DEF[p.id][0], { nodim: true, inset: false })}</div><div><p class="tag">Product range</p><h2>${esc(p.name)}</h2><p>${esc(p.intro)}</p></div><button class="x" data-act="close" aria-label="Close">×</button></div><div class="dr-host"></div>`;
  drawer.setAttribute('aria-label', p.name);
  mountHost($('.dr-host', drawer), newState(pid, tk), 'detail');
  drawer.hidden = scrim.hidden = false;
  document.body.classList.add('lock');
  requestAnimationFrame(() => { drawer.classList.add('in'); scrim.classList.add('in'); $('.x', drawer).focus(); });
}
function closeDrawer() {
  drawer.classList.remove('in'); scrim.classList.remove('in'); document.body.classList.remove('lock');
  setTimeout(() => { drawer.hidden = scrim.hidden = true; drawer.innerHTML = ''; }, 250);
  if (lastFocus) lastFocus.focus();
}

/* ---------- enquiry basket ---------- */
let basket = store.get('basket', []);
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('in'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('in'), 2200); };
function addToBasket(st) {
  const p = fam(st.p), t = typ(p, st.t), c = code(st);
  const ex = basket.find(i => i.code === c);
  if (ex) ex.qty = ex.qty || ''; else basket.push({ code: c, title: `${t.n} ${p.one}`, spec: `${dLab(p, st.d)} × ${st.L} mm · ${st.a} · ${st.b}`, qty: '' });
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

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]');
  if (a) {
    const act = a.dataset.act, hostEl = a.closest('[data-host]'), h = hostEl && hosts[hostEl.dataset.host];
    if (act === 'open') openDrawer(a.dataset.p, a.dataset.t);
    else if (act === 'close') closeDrawer();
    else if (act === 'type' && h) { h.st.t = a.dataset.t; renderHost(hostEl.dataset.host); }
    else if (act === 'fam' && h) { hosts[hostEl.dataset.host].st = newState(a.dataset.p); renderHost(hostEl.dataset.host); }
    else if (act === 'add' && h) addToBasket(h.st);
    else if (act === 'acc') { const open = a.getAttribute('aria-expanded') === 'true'; layoutC(open ? null : a.dataset.p); if (!open) $(`.lc-item[data-p="${a.dataset.p}"]`).scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    return;
  }
  const rm = e.target.closest('[data-rm]'); if (rm) { basket.splice(+rm.dataset.rm, 1); saveBasket(); }
});
document.addEventListener('change', e => {
  const s = e.target.closest('select[data-k]'); if (!s) return;
  const hostEl = s.closest('[data-host]'); if (!hostEl) return;
  const st = hosts[hostEl.dataset.host].st, k = s.dataset.k;
  st[k] = (k === 'd' || k === 'L') ? +s.value : s.value;
  renderHost(hostEl.dataset.host, k);
});
document.addEventListener('input', e => { const q = e.target.closest('[data-q]'); if (q) { basket[+q.dataset.q].qty = q.value; store.set('basket', basket); } });
scrim.addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!drawer.hidden) closeDrawer(); else $('#basket').hidden = true; } });
$('#layoutBtns').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLayout(b.dataset.l); });
$('#basketBtn').addEventListener('click', () => { $('#basket').hidden = !$('#basket').hidden; });
$('#basketClose').addEventListener('click', () => { $('#basket').hidden = true; });
$('#basketGo').addEventListener('click', () => {
  $('#basket').hidden = true;
  const m = $('#fMsg'); const list = basketText();
  m.value = (m.value.replace(/Parts requested:[\s\S]*$/, '').trim() + (m.value.trim() ? '\n\n' : '') + 'Parts requested:\n' + list).trim();
  location.hash = 'contact'; $('#contact').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#fName').focus({ preventScroll: true }), 600);
});

/* nav */
const burger = $('#burger'), links = $('#links');
burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
const navObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) $$('#links a').forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => navObs.observe(s));
const navEl = $('.nav');
const onScroll = () => navEl.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* hero drawing sheet */
const HERO = D.products.map(p => ({ p, t: typ(p, DEF[p.id][0]), d: DEF[p.id][1], L: DEF[p.id][2] }));
let hi = 2, heroTimer;
$('#heroTabs').innerHTML = HERO.map((h, i) => `<button role="tab" data-i="${i}">${esc(h.p.id === 'turned' ? 'Turned parts' : h.p.name)}</button>`).join('');
function heroShow(i) {
  hi = i; const h = HERO[i], box = $('#heroDwg');
  box.classList.remove('draw'); void box.offsetWidth;
  box.innerHTML = draw(h.p.id, h.t.k, { d: dLab(h.p, h.d), L: h.L, label: h.t.n });
  box.classList.add('draw');
  $('#heroName').textContent = `${h.t.n} · ${h.p.name}`;
  $('#heroCode').textContent = `ALY-${h.p.code}-${dLab(h.p, h.d).replace('Ø', 'D')}x${h.L}`;
  $$('#heroTabs button').forEach((b, n) => b.setAttribute('aria-selected', n === i));
}
$('#heroTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { clearInterval(heroTimer); heroShow(+b.dataset.i); } });
heroShow(hi);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) heroTimer = setInterval(() => heroShow((hi + 1) % HERO.length), 5000);

/* static sections */
$('#matGrid').innerHTML = D.materials.map(m => `<div class="mat"><span class="sw" style="background:${m.sw}"></span><div><b>${esc(m.n)}</b><span class="abbr">${esc(m.k)}</span><p>${esc(m.note)}</p><span class="used">${D.products.filter(p => p.specs.some(s => s.l === 'Materials' && s.v.includes(m.k))).map(p => p.name).join(' · ')}</span></div></div>`).join('');
$('#finGrid').innerHTML = D.finishes.map(f => `<div class="fin"><span class="sw" style="background:${f.sw}"></span><b>${esc(f.n)}</b><p>${esc(f.note)}</p></div>`).join('');
$('#custGrid').innerHTML = D.custom.map(c => `<div class="cust"><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p></div>`).join('');
$('#opsList').innerHTML = fam('turned').specs.find(s => s.l === 'Operations').v.map(o => `<li>${esc(o)}</li>`).join('') + '<li>Cold heading</li>';
$('#fFam').innerHTML += D.products.map(p => `<option>${esc(p.name)}</option>`).join('') + '<option>Custom / OEM part</option>';
$('#footProd').innerHTML = D.products.map(p => `<li><a href="#products">${esc(p.name)}</a></li>`).join('');
const C = D.contact;
$('#cEmail').textContent = C.email; $('#cEmail').href = 'mailto:' + C.email;
$('#cPhone').textContent = C.phone; $('#cPhone').href = 'tel:+' + C.phoneRaw;
$('#cAddr').innerHTML = C.address.map(esc).join('<br>');
$('#cMap').href = C.map;
$('#footContact').innerHTML = `<li>${esc(C.email)}</li><li>${esc(C.phone)}</li><li>${esc(C.address[2])}</li>`;
$('#yr').textContent = new Date().getFullYear();

/* form */
$('#rfq').addEventListener('submit', e => {
  e.preventDefault();
  const f = id => $('#' + id).value.trim();
  const bad = ['fName', 'fEmail'].filter(id => !f(id) || (id === 'fEmail' && !/^\S+@\S+\.\S+$/.test(f(id))));
  $$('#rfq input').forEach(i => i.classList.toggle('err', bad.includes(i.id)));
  if (bad.length) { $('#' + bad[0]).focus(); return; }
  const body = `Name: ${f('fName')}\nCompany: ${f('fCompany')}\nEmail: ${f('fEmail')}\nPhone: ${f('fPhone')}\nProduct family: ${f('fFam')}\nQuantity: ${f('fQty')}\n\n${f('fMsg')}`;
  const subj = `Quote request: ${f('fCompany') || f('fName')}`;
  const s = $('#sent'); s.hidden = false;
  s.innerHTML = `<p><b>Your enquiry is ready.</b> Choose how to send it. Nothing has been sent yet.</p>
    <div class="send-row"><a class="btn btn-blue" href="mailto:${C.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}">Send by email</a>
    <a class="btn btn-wa" href="https://wa.me/${C.phoneRaw}?text=${encodeURIComponent(subj + '\n\n' + body)}" target="_blank" rel="noopener">Send on WhatsApp</a>
    <button type="button" class="btn btn-ghost" id="copyQ">Copy text</button></div>
    <pre>${esc(body)}</pre><p class="hint">Or email it to ${esc(C.email)}.</p>`;
  $('#copyQ').addEventListener('click', () => { navigator.clipboard.writeText(body).then(() => toast('Enquiry copied'), () => toast('Copy not allowed here. Select the text instead.')); });
});

setLayout(layout);
renderBasket();
}
