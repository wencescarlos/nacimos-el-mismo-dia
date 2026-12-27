{
const $ = i => document.getElementById(i), MS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const nz = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
const quita = t => nz(t).replace(/^(san|santa|santo|santos|santas) /, ''), fecha = k => { const [m, d] = k.split('-'); return `${d} de ${MS[m - 1]}`; };
const MOVIL = { rocio: 'El santo de Rocío es el lunes de Pentecostés, 50 días después del Domingo de Resurrección, así que cambia cada año.', trinidad: 'El santo de Trinidad es el domingo siguiente a Pentecostés, así que cambia cada año.', amparo: 'El santo de Amparo cambia según el lugar. En Valencia es el segundo domingo de mayo.' };
let datos;
const carga = () => datos ??= fetch('/santos.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => { for (const s of j.s) s.q = quita(s[1]); return j; }).catch(e => { datos = null; throw e; });
const el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
const cuando = k => { const [m, d] = k.split('-').map(Number), h = new Date(), hoy = Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()); let y = h.getFullYear(); if (m === 2 && d === 29) while (new Date(Date.UTC(y, 1, 29)).getUTCMonth() !== 1 || Date.UTC(y, 1, 29) < hoy) y++; else if (Date.UTC(y, m - 1, d) < hoy) y++; const n = Math.round((Date.UTC(y, m - 1, d) - hoy) / 864e5); return n === 0 ? '¡Es hoy!' : n === 1 ? '¡Es mañana!' : `Faltan ${n} días.`; };
const enlace = (k, t) => { const a = el('a', t || fecha(k)); a.href = '/' + fecha(k).replaceAll(' ', '-'); return a; };
const mira = (j, q) => { const n = j.n.find(x => nz(x[0]) === q), L = j.s.filter(s => s.q === q || s.q.startsWith(q + ' ')).sort((a, b) => (b[2] || 0) - (a[2] || 0)); return n || L.length ? { n, L } : null; };
function tarjeta(nombre, r, aviso) {
  const c = el('div', '', 'res'), k = r.n?.[1] || r.L[0][0], s = r.n?.[2] || r.L[0][1];
  if (aviso) c.append(el('p', aviso));
  c.append(el('p', r.n ? `El santo de ${nombre} se suele celebrar el` : `Puedes celebrar el santo de ${nombre} el`));
  const g = el('p', '', 'gr'); g.append(enlace(k)); c.append(g, el('p', `${s}. ${cuando(k)}`));
  const o = r.L.filter(x => !(x[0] === k)).slice(0, 6);
  if (o.length) { const u = el('ul'); for (const x of o) { const l = el('li'); l.append(enlace(x[0]), ` ${x[1]}`); u.append(l); } c.append(el('h2', 'Otras fechas con ese nombre'), u); }
  return c;
}
async function busca(txt) {
  const v = txt.trim().replace(/\s+/g, ' ').slice(0, 40), q = quita(v), R = $('rs'); if (!q) { R.replaceChildren(el('p', 'Escribe un nombre.')); return; }
  const bien = t => t.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' '), nom = (v === v.toLowerCase() ? bien(v) : v).replace(/^(San|Santa|Santo) (?=.)/i, '');
  let j; try { j = await carga(); } catch { R.replaceChildren(el('p', 'No se ha podido cargar el santoral. Prueba otra vez.')); return; }
  const uno = (n, p) => { if (MOVIL[p]) { const c = el('div', '', 'res'); c.append(el('p', MOVIL[p])); return c; }
    const r = mira(j, p); if (r) return tarjeta(n, r);
    for (const x of p.endsWith('a') ? [p.slice(0, -1) + 'o', p.slice(0, -1)] : p.endsWith('o') ? [p.slice(0, -1) + 'a'] : [p + 'a', p + 'o']) { const z = x.length > 2 && mira(j, x); if (z) return tarjeta(n, z, `No encuentro un santo llamado exactamente ${n}, pero sí uno con un nombre muy parecido.`); }
    return null; };
  const doble = q.includes(' ') && !j.n.some(x => nz(x[0]) === q), junto = doble && mira(j, q);
  let C = doble ? [] : [uno(nom, q)];
  if (doble) { const W = nom.split(' ').filter(w => !['de', 'del', 'la', 'las', 'los', 'el', 'y'].includes(nz(w)) && nz(w)); W.sort((a, b) => (nz(a) === 'maria') - (nz(b) === 'maria')); C = W.slice(0, 3).map(w => uno(w, nz(w))); if (junto) C.push(tarjeta(nom, junto)); }
  C = C.filter(Boolean); if (!C.length) { const c = el('div', '', 'res'); c.append(el('p', `No encuentro un santo que se llame ${nom}. Por tradición, quien no tiene santo propio lo celebra el Día de Todos los Santos:`)); const g = el('p', '', 'gr'); g.append(enlace('11-1')); c.append(g); C = [c]; }
  R.replaceChildren(...C);
}
$('bs').addEventListener('submit', e => { e.preventDefault(); $('nb').blur(); busca($('nb').value); });
$('nb').addEventListener('focus', () => carga().catch(() => {}), { once: true });
const h = () => { let n = ''; try { n = decodeURIComponent(location.hash.slice(1)); } catch {} if (n) { history.replaceState(null, '', location.pathname); $('nb').value = n.slice(0, 40); busca(n); } }; h(); addEventListener('hashchange', h);
}
