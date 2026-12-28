import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const pub = new URL("../public/", import.meta.url), web = "https://nacimos-el-mismo-dia.wencescarlos.workers.dev/";
const leer = n => readFileSync(new URL(n, pub), "utf8"), casa = leer("index.html");
const caja = { window: { dispatchEvent() {} }, Event: class {} };
vm.runInNewContext(leer("../datos/gente.js"), caja);
const G = caja.window.GENTE;
const SA = JSON.parse(leer("../datos/santos.json"));
const NO = JSON.parse(leer("../datos/nombres.json"));
const HI = vm.runInNewContext(casa.match(/const HI=(\[[\s\S]*?\n?\])(?:\.\w+\(.*?)?;\s*\n/)[1]);
const D = JSON.parse(casa.match(/<script id="data"[^>]*>([\s\S]*?)<\/script>/)[1]);

const MS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const LARGO = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], SEM = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const SIGNOS = [["Capricornio", 119], ["Acuario", 218], ["Piscis", 320], ["Aries", 419], ["Tauro", 520], ["Géminis", 620], ["Cáncer", 722], ["Leo", 822], ["Virgo", 922], ["Libra", 1022], ["Escorpio", 1121], ["Sagitario", 1221], ["Capricornio", 1231]];
const signo = (m, d) => SIGNOS.find(s => m * 100 + d <= s[1]);
const e = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const may = s => s[0].toUpperCase() + s.slice(1), n1 = x => String(x).replace(".", ",");
const DIAS = MS.flatMap((mes, i) => Array.from({ length: LARGO[i] }, (_, j) => ({ d: j + 1, m: i + 1, t: `${j + 1} de ${mes}`, u: `${j + 1}-de-${mes}` })));
const HOY = new Date(), ANIO = HOY.getFullYear(), POB = D.p[ANIO] * 1000;
const inis = n => { const w = n.replace(/[^\p{L}\s]/gu, "").split(/\s+/).filter(Boolean); return ((w[0]?.[0] || "") + (w.length > 1 ? w.at(-1)[0] : "")).toUpperCase(); };
const TONO = ["#8f1240", "#0f7a6c", "#b3400a", "#6d0a2f", "#1c4f8a"];
const y = L => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + (/^h?i(?![aeo])/i.test(L.at(-1)) ? " e " : " y ") + L.at(-1);

const marco = (titulo, desc, ruta, cuerpo, extra = "") => `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(titulo)}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${web}${ruta}">
<meta name="theme-color" content="#8f1240">
<meta property="og:url" content="${web}${ruta}"><meta property="og:type" content="website"><meta property="og:site_name" content="Nacimos el mismo día"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="${e(titulo)}"><meta property="og:description" content="${e(desc)}">
<meta property="og:image" content="${web}portada-redes.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icono-192.png" sizes="192x192" type="image/png"><link rel="icon" href="/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icono-180.png">
<link rel="preload" href="/fuentes/fredoka.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/dias.css">${extra}</head><body>
${cuerpo}
<footer class="pie"><div class="in"><p class="lema">Hice esta página para recordarme que cumplir años es una suerte.</p>
<a class="fir" href="https://github.com/wencescarlos" rel="author"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>wencescarlos</a>
<div class="til"><a href="/">Nacimos el mismo día</a><a href="${ruta === "santos" ? "/dias" : "/santos"}">${ruta === "santos" ? "Famosos de cada día del año" : "¿Cuándo es mi santo?"}</a></div>
<p class="min">${ruta === "dias" || ruta === "santos" ? "" : '<a href="/dias">Todos los días del año</a>'}${ruta === "datos" ? "" : '<a href="/datos">De dónde salen los datos</a>'}<a href="https://github.com/wencescarlos/nacimos-el-mismo-dia/issues/new?title=${encodeURIComponent("Error en /" + ruta)}">¿Has visto un error?</a></p>
<div class="fin"><div class="vel" aria-hidden="true"><u><svg class="ll" viewBox="0 0 20 34" aria-hidden="true"><path d="M10 34V22" stroke="#fff1e6" stroke-width="2.5"/><path class="f" d="M10 0q12 14 0 25q-12-11 0-25z" fill="#ffc93c"/></svg></u><u><svg class="ll" viewBox="0 0 20 34" aria-hidden="true"><path d="M10 34V22" stroke="#fff1e6" stroke-width="2.5"/><path class="f" d="M10 0q12 14 0 25q-12-11 0-25z" fill="#ffc93c"/></svg></u><u><svg class="ll" viewBox="0 0 20 34" aria-hidden="true"><path d="M10 34V22" stroke="#fff1e6" stroke-width="2.5"/><path class="f" d="M10 0q12 14 0 25q-12-11 0-25z" fill="#ffc93c"/></svg></u></div></div></div></footer>
</body></html>
`;

const EPOCAS = [["Antes de 1900", -9999, 1899], ["De 1900 a 1949", 1900, 1949], ["De 1950 a 1969", 1950, 1969], ["De 1970 a 1989", 1970, 1989], ["Desde 1990", 1990, 9999]];

function pagina(x, i) {
  const { d, m, t } = x, k = `${m}-${d}`, bis = k === "2-29", ant = DIAS[(i + 365) % 366], sig = DIAS[(i + 1) % 366];
  const vis = new Set(), todos = [];
  const mete = (a, n, c) => { const q = a + n.toLowerCase(); if (!vis.has(q)) { vis.add(q); todos.push([+a, n, c]); } };
  for (const [a, n, c] of G.t[k]) mete(a, n, c);
  for (const a in G.x[k]) for (const [n, c] of G.x[k][a]) mete(a, n, c);
  const top = todos.slice(0, 6), tres = y(top.slice(0, 3).map(p => p[1]));
  todos.sort((a, b) => a[0] - b[0] || a[1].localeCompare(b[1], "es"));
  const hechos = HI.filter(h => h[1] === m && h[2] === d).sort((a, b) => a[0] - b[0]);
  const dia = DIAS.filter((q, j) => j <= i && (bis || q.u !== "29-de-febrero")).length, faltan = (bis ? 366 : 365) - dia;
  const con = new Date(Date.UTC(2027, m - 1, d) - 266 * 864e5), s = signo(m, d), borde = [1, 0, -1].some(q => { const z = new Date(Date.UTC(2028, m - 1, d + q)); return signo(z.getUTCMonth() + 1, z.getUTCDate())[0] !== s[0]; });
  const prox = []; for (let a = ANIO + 1; prox.length < 3; a++) if (!bis || new Date(Date.UTC(a, 1, 29)).getUTCMonth() === 1) prox.push(`${SEM[new Date(Date.UTC(a, m - 1, d)).getUTCDay()]} en ${a}`);
  const mill = n1((POB / 365.2425 * (bis ? .2425 : 1) / 1e6).toFixed(1));
  const datos = [
    [`${mill} millones`, `de personas cumplen años el ${t}, más o menos.${bis ? " Son muchas menos que en cualquier otra fecha, porque este día solo existe en los años bisiestos." : " Es un reparto a partes iguales de la población mundial entre los días del año."}`],
    [`Día ${dia}`, `de un año ${bis ? "bisiesto" : "normal"}. ${faltan ? `Después ${faltan === 1 ? "queda 1 día" : `quedan ${faltan} días`} para acabarlo.` : "Es el último: cumples años y despides el año a la vez."}`],
    [may(prox[0].split(" ")[0]), `Así caerá el ${t}: ${y(prox)}.`],
    [s[0], `es el signo del zodiaco de quien nace el ${t}.${borde ? " Está junto al cambio de signo, que puede moverse un día según el año." : ""}`],
    [`${con.getUTCDate()} de ${MS[con.getUTCMonth()]}`, `es la fecha aproximada de concepción de quien nace el ${t}, tras un embarazo de duración normal.`],
  ];
  const cuerpo = `<header><div class="in"><nav class="miga" aria-label="Ruta"><a href="/">Nacimos el mismo día</a> <span aria-hidden="true">›</span> <a href="/dias#${MS[m - 1]}">${may(MS[m - 1])}</a></nav>
<div class="hoja" aria-hidden="true"><b>${MS[m - 1]}</b><i>${d}</i></div>
<h1>Famosos que nacieron el ${t}</h1>
<p class="lead">${e(tres)} nacieron un ${t}. ¿Y tú?</p>
<form id="ir"><label for="a">Yo nací un ${t} de…</label><select id="a"></select><button>Ver mi día</button></form>
<noscript><p><a href="/">¿Naciste este día? Pon tu fecha completa</a></p></noscript></div></header>
<main><section><div class="in"><h2>Los más célebres del ${t}</h2>
<ul class="top">${top.map(([a, n, c]) => `<li><span class="av" style="background:${TONO[n.length % 5]}" aria-hidden="true">${e(inis(n))}</span><b>${e(n)}</b><span>${e(G.f[c])}, ${a}</span></li>`).join("")}</ul></div></section>
<section class="rosa"><div class="in"><h2>Qué santo es el ${t}</h2><ul class="santos">${SA[k].p.map(n => `<li>${e(n)}</li>`).join("")}</ul>${SA[k].o.length ? `<p>La tradición católica recuerda también a ${e(y(SA[k].o))}.</p>` : ""}${NO.nombres.some(q => q[1] === k) ? `<p class="fel">Pueden celebrar su santo: <b>${e(y(NO.nombres.filter(q => q[1] === k).map(q => q[0])))}</b>.</p>` : ""}<p class="fel"><a href="/santos">Busca cuándo es tu santo por tu nombre</a></p></div></section>
${hechos.length ? `<section class="osc"><div class="in"><h2>Qué pasó un ${t}</h2><ul class="hechos">${hechos.map(h => `<li><b>${h[0]}</b> ${e(h[3])}</li>`).join("")}</ul></div></section>` : ""}
<section><div class="in"><h2>Todos los nacidos el ${t}, por año</h2><p>${todos.length} nombres de nuestra lista, del más antiguo al más reciente.</p>
${EPOCAS.map(([h, a, b]) => [h, todos.filter(p => p[0] >= a && p[0] <= b)]).filter(q => q[1].length).map(([h, L]) => `<h3>${h}</h3><ul class="lista">${L.map(([a, n, c]) => `<li><i>${a}</i><b>${e(n)}</b><span>${e(G.f[c])}</span></li>`).join("")}</ul>`).join("\n")}</div></section>
<section class="rosa"><div class="in"><h2>El ${t} en datos</h2><dl>${datos.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></section>
<nav class="pasos" aria-label="Otros días"><a rel="prev" href="/${ant.u}"><small>Día anterior</small>${ant.t}</a><a rel="next" href="/${sig.u}"><small>Día siguiente</small>${sig.t}</a></nav></main>
<script>{const s=document.getElementById('a'),n=new Date().getFullYear();let h='<option value="">año</option>';for(let y=n;y>n-100;y--)if(${bis ? "new Date(y,1,29).getMonth()===1" : "1"})h+='<option>'+y+'</option>';s.innerHTML=h;document.getElementById('ir').addEventListener('submit',e=>{e.preventDefault();location.href='/#${d}-${m}'+(s.value?'-'+s.value:'')})}</script>`;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Nacimos el mismo día", ""], ["Todos los días del año", "dias"], [may(t), x.u]].map(([name, r], j) => ({ "@type": "ListItem", position: j + 1, name, item: web + r })) };
  writeFileSync(new URL(x.u + ".html", pub), marco(`Famosos que nacieron el ${t} y santo del día`, `${tres} nacieron un ${t}. Santoral: ${SA[k].p[0]}. Mira la lista completa por año y cuántas personas cumplen contigo.`, x.u, cuerpo, `\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`));
  return todos.length;
}

const cuantos = DIAS.map(pagina);
mkdirSync(new URL("gente/", pub), { recursive: true });
for (const { m, d } of DIAS) {
  const k = `${m}-${d}`, x = {};
  for (const a in G.x[k]) x[a] = G.x[k][a].map(([n, c]) => [n, G.f[c]]);
  writeFileSync(new URL(`gente/${k}.json`, pub), JSON.stringify({ t: G.t[k].map(([a, n, c]) => [a, n, G.f[c]]), x, s: SA[k].p, o: SA[k].o }));
}
writeFileSync(new URL("dias.html", pub), marco("Famosos por fecha de nacimiento: todos los días del año", "Elige un día del año y descubre qué famosos nacieron en esa fecha, qué pasó y cuántas personas lo celebran.", "dias",
  `<header><div class="in"><nav class="miga" aria-label="Ruta"><a href="/">Nacimos el mismo día</a></nav><h1>¿Quién nació cada día del año?</h1><p class="lead">Elige una fecha: la tuya, la de tu madre o la de quien quieras felicitar.</p></div></header>
<main><section><div class="in meses">${MS.map((mes, i) => `<div id="${mes}"><h2>${may(mes)}</h2><ul>${DIAS.filter(x => x.m === i + 1).map(x => `<li><a href="/${x.u}" aria-label="${x.t}">${x.d}</a></li>`).join("")}</ul></div>`).join("\n")}</div></section></main>`));
writeFileSync(new URL("datos.html", pub), marco("De dónde salen los datos", "Fuentes, licencias y privacidad de Nacimos el mismo día: Naciones Unidas, Wikipedia, catálogos de estrellas y santoral.", "datos",
  `<header><div class="in"><nav class="miga" aria-label="Ruta"><a href="/">Nacimos el mismo día</a></nav><h1>De dónde salen los datos</h1><p class="lead">Las fuentes, cómo se hacen los cálculos y qué pasa con lo que escribes.</p></div></header>
<main><section><div class="in texto">
<h2>Población y esperanza de vida</h2>
<p>Son estimaciones, no un registro de personas. La base es <a href="https://population.un.org/wpp/">World Population Prospects 2024</a>, de Naciones Unidas (licencia CC BY 3.0 IGO), con datos hasta 2023. Desde entonces se aplica a cada generación la mortalidad que proyecta la propia ONU; el dato de cada país usa su proyección de población.</p>
<p>La ONU publica personas por año de nacimiento, no por día. Aquí se reparten por igual entre los días del año, aunque en realidad nace más gente unos días que otros. El contador en directo sigue un ritmo medio, no registros reales.</p>
<p>La supervivencia infantil y la esperanza de vida se calculan con las tablas de la ONU; los valores de este año son su proyección. Los años que quedan en promedio salen de la mortalidad por edad que la ONU proyecta para cada país y para el mundo, sin distinguir entre hombres y mujeres ni tener en cuenta tu salud. Latidos y respiraciones suponen 70 y 15 por minuto; los kilómetros, la velocidad media de la Tierra, 29,78 km por segundo. Las 600 horas para un nivel B2 son el tope de la <a href="https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours">guía de Cambridge English</a>, pensada para inglés con clases.</p>
<h2>Estrellas y Luna</h2>
<p>Las distancias de las estrellas son del catálogo <a href="https://github.com/astronexus/HYG-Database">HYG</a> (licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>) y tienen margen de error. La fase de la Luna se calcula para las 21 h UTC de tu fecha. La posición de los planetas usa los <a href="https://ssd.jpl.nasa.gov/planets/approx_pos.html">elementos orbitales aproximados del JPL</a>, de la NASA.</p>
<h2>Signo del zodiaco</h2>
<p>El signo sale de la posición calculada del Sol, no de una tabla de fechas, porque el día del cambio varía un poco cada año. La Luna usa los términos principales de Meeus y los planetas, los elementos del JPL; el error es de unas décimas de grado como mucho. Cuando el Sol o la Luna cambiaron de signo ese día, se muestran los dos. El ascendente usa el horario oficial que tu navegador conoce para cada ciudad y fecha.</p>
<p>Las figuras de las constelaciones son de <a href="https://github.com/ofrohn/d3-celestial">d3-celestial</a>, © 2015 Olaf Frohn (<a href="https://github.com/wencescarlos/nacimos-el-mismo-dia/blob/main/datos/constelaciones-LICENSE.txt">licencia BSD</a>), y las estrellas, del catálogo HYG. Los límites entre constelaciones son los de la Unión Astronómica Internacional. Rasgos, regentes, afinidades y horóscopo chino son tradición, sin base científica.</p>
<h2>Mapa de nacimientos</h2>
<p>El mapa usa los nacimientos por país de la ONU, fronteras de <a href="https://www.naturalearthdata.com/">Natural Earth</a> y ciudades de <a href="https://www.geonames.org/">GeoNames</a> (CC BY 4.0).</p>
<h2>Famosos y santos</h2>
<p>Los nacimientos célebres vienen de <a href="https://en.wikipedia.org/wiki/List_of_days_of_the_year">Wikipedia en inglés</a> (licencia <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es">CC BY-SA 3.0</a>), recopilados por el proyecto <a href="https://github.com/OpenVoiceOS/ovos-skill-days-in-history">OpenVoiceOS</a> y ordenados según Pantheon 1.0. La selección es nuestra: deja fuera a políticos, militares y figuras violentas, y puede tener errores u olvidos.</p>
<p>El santoral parte de los nombres reunidos por el proyecto <a href="https://github.com/Breviarium-app/breviarium--santus--core">Sanctus</a> (licencia MIT), con ajustes nuestros. Algunas fechas cambian según el país o la diócesis.</p>
<p>En «Todavía estás a tiempo», cada edad se calcula con la fecha de nacimiento y la del logro. Kimani Maruge no tenía papeles: su edad es la que registró Guinness.</p>
<h2>Curiosidades sobre ti</h2>
<p>La fila supone un metro y medio por persona y distancias en línea recta. El día de 24 horas reparte los años que llevas y los que quedan en promedio en tu país. Las vidas de los animales son aproximadas: 11,2 años para un perro y 11,7 para un gato, según el <a href="https://www.rvc.ac.uk/vetcompass">Royal Veterinary College</a> con datos del Reino Unido; al menos 272 para el tiburón de Groenlandia, según un <a href="https://pubmed.ncbi.nlm.nih.gov/27516602/">estudio de 2016 en Science</a>; y unas cuatro semanas para la mosca, 2 años para el hámster, 60 para el elefante y 100 para la tortuga gigante.</p>
<h2>Tu privacidad</h2>
<p>Las fechas que escribas no se envían a este sitio: los cálculos se hacen en tu navegador, que solo pide la lista de famosos de tu día y mes, sin el año. Tu fecha solo se guarda si marcas «Recordar mi fecha», en tu dispositivo, y solo sale de él si tú compartes un enlace o una imagen, o añades un evento a un calendario. Si pones una foto, un nombre o un texto en una imagen, tampoco salen de tu dispositivo hasta que la compartas. La hora de nacimiento que pongas para el ascendente no se envía ni se guarda. El contador solo suma una visita, sin cookies ni datos tuyos.</p>
<h2>El código</h2>
<p>Esta web es de código abierto, con licencia MIT. Puedes verlo o avisarme de un error en <a href="https://github.com/wencescarlos/nacimos-el-mismo-dia">GitHub</a>.</p>
</div></section></main>`));
writeFileSync(new URL("404.html", pub), marco("Esta página no existe", "La dirección que buscas no existe en Nacimos el mismo día.", "404",
  `<header><div class="in"><h1>Aquí no ha nacido nada</h1><p class="lead">Esta dirección no existe o ha cambiado. Pero tu fecha de nacimiento seguro que sí.</p></div></header>
<main><section><div class="in texto"><p><a href="/">Descubre cuántas personas nacieron tu mismo día</a></p><p><a href="/dias">Mira quién nació cada día del año</a></p></div></section></main>`, '<meta name="robots" content="noindex">').replace(/<link rel="canonical"[^>]*>\n/, ""));
const fecha = k => { const [m, d] = k.split("-"); return `${d} de ${MS[m - 1]}`; }, sin = t => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(), letras = {};
for (const q of NO.nombres) (letras[sin(q[0])[0].toUpperCase()] ??= []).push(q);
writeFileSync(new URL("santos.json", pub), JSON.stringify({ n: NO.nombres, s: NO.santos }));
writeFileSync(new URL("santos.html", pub), marco("¿Cuándo es mi santo? Busca tu nombre", "Escribe tu nombre y descubre qué día se celebra tu santo. Más de 400 nombres habituales y el santoral de todo el año.", "santos",
  `<header><div class="in"><nav class="miga" aria-label="Ruta"><a href="/">Nacimos el mismo día</a></nav><h1>¿Cuándo es mi santo?</h1><p class="lead">Escribe un nombre: el tuyo o el de quien quieras felicitar.</p>
<form id="bs" class="bus"><label for="nb">Nombre</label><input id="nb" maxlength="40" autocomplete="off" autocapitalize="words" enterkeyhint="search"><button>Buscar</button></form>
<div id="rs" role="status"></div></div></header>
<main><section><div class="in"><h2>Santos por nombre, de la A a la Z</h2><p>Los días más habituales. Si tu nombre no está, búscalo arriba: hay muchos más.</p>
${Object.entries(letras).map(([l, L]) => `<h3>${l}</h3><ul class="abc">${L.map(q => `<li><b>${e(q[0])}</b><a href="/${fecha(q[1]).replaceAll(" ", "-")}">${fecha(q[1])}</a></li>`).join("")}</ul>`).join("\n")}
<p class="acl">Un mismo nombre puede tener varios santos, y cada país o familia celebra el suyo. Los nombres sin «San» o «Santa» delante son de personas beatificadas; alguna puede haber sido canonizada después.</p></div></section></main>
<script src="/santos.js"></script>`));
const f = HOY.toISOString().slice(0, 10);
writeFileSync(new URL("sitemap.xml", pub), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "dias", "santos", "datos", ...DIAS.map(x => x.u)].map(u => `<url><loc>${web}${u}</loc><lastmod>${f}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(new URL("robots.txt", pub), `User-agent: *\nAllow: /\n\nSitemap: ${web}sitemap.xml\n`);
console.log(DIAS.length, "días;", Math.min(...cuantos), "a", Math.max(...cuantos), "nombres por día");
