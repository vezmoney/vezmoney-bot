// navidad.mjs (skin) — diseños de la temporada de Navidad y fin de año de VezMoney (réplica del plan de SET, con la marca VezMoney).
// Marca: azul protagonista, blanco y rosa como acento; dorado y rojo solo en los adornos (luces, esferas, regalos). Sin emojis dentro de la imagen
// (en el servidor de GitHub no se dibujan): los adornos son SVG. La tasa NUNCA se redondea; los montos que recibe se truncan (conv).
import { A, ph, logo, btn, fit, rt, conv, money, pair, page, pageFeed, C } from "./_k.mjs";
import { baseTxt } from "../common.mjs";

const AZ = C.azul, AZ2 = C.vez, ROS = C.rosa, ORO = "#F5C45E", ROJO = "#E0302B";
const hl = (s) => String(s).replace(/\{\{(.+?)\}\}/g, (_, t) => `<span style="color:${ORO}">${t}</span>`);
const FOTO_POS = { cena_nochebuena: "50% 30%", decorando_arbol: "40% 40%", abrazo_arbol: "50% 40%", celular_arbol: "50% 35%", regalos_arbol: "50% 40%", familia_arbol: "50% 40%", brindis: "50% 30%", mama_hija_arbol: "60% 30%", reunidos_arbol: "50% 45%", videollamada: "50% 35%", nino_regalo: "50% 40%", nina_regalo: "50% 40%", foto_familia_arbol: "50% 40%", fuegos_artificiales: "50% 40%", bengalas_ano_nuevo: "50% 40%", abrazo_fuegos: "50% 40%" };
const foto = (n, st = "left:0;top:0;width:100%;height:100%") => ph(`nav_${n}.jpg`, FOTO_POS[n] ?? "50% 40%", st);

// ── adornos SVG ───────────────────────────────────────────────────────────
const copo = (x, y, s, o = 0.85) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${o}" viewBox="-50 -50 100 100"><g stroke="#fff" stroke-width="6" stroke-linecap="round">${[0, 60, 120].map((r) => `<g transform="rotate(${r})"><line x1="0" y1="-44" x2="0" y2="44"/><line x1="0" y1="-30" x2="-12" y2="-40"/><line x1="0" y1="-30" x2="12" y2="-40"/><line x1="0" y1="30" x2="-12" y2="40"/><line x1="0" y1="30" x2="12" y2="40"/></g>`).join("")}</g></svg>`;
const copos = (l) => l.map(([x, y, s, o]) => copo(x, y, s, o)).join("");
const luces = (y, w = 1080) => { const cols = [ROJO, ORO, "#fff", ROS, "#5B8CFF"]; let p = "", b = ""; for (let i = 0; i <= 12; i++) { const x = (w / 12) * i, yy = y + (i % 2 ? 40 : 0); p += `${i ? "L" : "M"}${x},${yy} `; if (i) b += `<circle cx="${x - w / 24}" cy="${y + 26}" r="13" fill="${cols[i % 5]}" style="filter:drop-shadow(0 0 10px ${cols[i % 5]})"/>`; } return `<svg style="position:absolute;left:0;top:0" width="${w}" height="${y + 80}"><path d="${p}" fill="none" stroke="#000a33" stroke-width="5"/>${b}</svg>`; };
const bola = (x, y, s, col, interior = "") => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s * 1.12}px">
<div style="position:absolute;left:${s * 0.38}px;top:0;width:${s * 0.24}px;height:${s * 0.16}px;background:linear-gradient(#f5d36b,#b8860b);border-radius:6px"></div>
<div style="position:absolute;left:0;top:${s * 0.12}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.75) 0 8%,${col} 38%,rgba(0,0,0,.35) 100%),${col};box-shadow:0 18px 30px rgba(0,0,0,.3);overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center">${interior}</div></div>`;
const regalo = (x, y, w, h, col = ROJO, cinta = ORO) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">
<div style="position:absolute;left:0;right:0;top:${h * 0.22}px;bottom:0;background:linear-gradient(135deg,${col},#a91d19);border-radius:18px;box-shadow:0 30px 50px rgba(0,0,0,.35)"></div>
<div style="position:absolute;left:-14px;right:-14px;top:${h * 0.14}px;height:${h * 0.16}px;background:linear-gradient(135deg,#f0443e,${col});border-radius:14px"></div>
<div style="position:absolute;left:${w / 2 - w * 0.07}px;width:${w * 0.14}px;top:${h * 0.14}px;bottom:0;background:${cinta}"></div>
<svg style="position:absolute;left:${w / 2 - 110}px;top:-${h * 0.02}px" width="220" height="${h * 0.2}" viewBox="0 0 220 120"><path d="M110 100 C40 120 0 40 50 20 C90 5 105 70 110 100 C115 70 130 5 170 20 C220 40 180 120 110 100Z" fill="${cinta}" stroke="#b8860b" stroke-width="4"/></svg></div>`;
const arbol = (x, y, w) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${w * 1.25}" viewBox="0 0 200 250">
<polygon points="100,18 30,110 170,110" fill="#187D41"/><polygon points="100,60 15,170 185,170" fill="#2F8F48"/><polygon points="100,110 0,235 200,235" fill="#1E9D53"/>
<rect x="85" y="232" width="30" height="18" fill="#7a4a1e"/><polygon points="100,0 108,18 128,18 112,30 118,50 100,38 82,50 88,30 72,18 92,18" fill="${ORO}"/>
<circle cx="70" cy="140" r="9" fill="${ROJO}"/><circle cx="130" cy="150" r="9" fill="${ORO}"/><circle cx="100" cy="95" r="8" fill="#fff"/><circle cx="55" cy="205" r="10" fill="${ORO}"/><circle cx="150" cy="210" r="10" fill="${ROS}"/><circle cx="100" cy="190" r="9" fill="#fff"/></svg>`;
const confeti = (n = 40, seed = 7, h = 1920) => { let s = seed, o = ""; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280); const cols = [ORO, ROS, "#fff", "#5B8CFF", ROJO]; for (let i = 0; i < n; i++) o += `<div style="position:absolute;left:${(r() * 1040).toFixed(0)}px;top:${(r() * (h - 200)).toFixed(0)}px;width:${8 + r() * 12}px;height:${14 + r() * 14}px;background:${cols[i % 5]};opacity:.85;transform:rotate(${(r() * 180).toFixed(0)}deg);border-radius:3px"></div>`; return o; };
const copas = (x, y, w) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w}" height="${w * 0.8}" viewBox="0 0 300 240"><g transform="translate(40 0) rotate(-14 100 190)"><path d="M70 20 h60 l-8 80 a22 22 0 0 1 -44 0z" fill="#fff" opacity=".92"/><rect x="96" y="100" width="8" height="70" fill="#fff"/><rect x="72" y="170" width="56" height="10" rx="5" fill="#fff"/><rect x="74" y="34" width="52" height="30" fill="${ORO}" opacity=".8"/></g><g transform="translate(90 0) rotate(14 100 190)"><path d="M70 20 h60 l-8 80 a22 22 0 0 1 -44 0z" fill="#fff" opacity=".92"/><rect x="96" y="100" width="8" height="70" fill="#fff"/><rect x="72" y="170" width="56" height="10" rx="5" fill="#fff"/><rect x="74" y="34" width="52" height="30" fill="${ORO}" opacity=".8"/></g></svg>`;
const calendario = (x, y, tope, n, etiqueta = "días para Navidad", dorado = false) => (n === 1 ? ((tope = "Falta"), (etiqueta = etiqueta.replace("días", "día"))) : 0, A(`left:${x}px;top:${y}px;width:230px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 22px 44px rgba(0,0,40,.4);text-align:center`, `<div style="background:${dorado ? ORO : ROJO};color:${dorado ? AZ : "#fff"};font-weight:800;font-size:26px;padding:10px 0">${tope}</div><div style="font-weight:900;font-size:110px;line-height:1.05;color:${AZ};letter-spacing:-.04em;padding-top:6px">${n}</div><div style="font-weight:700;font-size:23px;color:#5D6574;padding-bottom:16px">${etiqueta}</div>`));

// ── piezas de la tasa ─────────────────────────────────────────────────────
const noche = A(`inset:0;background:radial-gradient(900px 700px at 85% 8%,#0A38B8 0,transparent 62%),linear-gradient(180deg,${AZ},${AZ2} 70%,#0A2A9A)`);
const veloFoto = (h) => A(`left:0;right:0;bottom:0;height:${h}px;background:linear-gradient(180deg,rgba(0,28,112,0),rgba(0,28,112,.82) 38%,${AZ} 80%)`);
const chip = (d) => `<div style="display:inline-flex;align-items:center;gap:14px;background:#fff;color:${AZ};border-radius:999px;padding:12px 28px 12px 18px;font-weight:800;font-size:28px">${pair(d.cor, 42, "#fff", ROS)}<span>Tasa de las ${d.hh}</span></div>`;
const bloqueTasa = (d, top, { size = 170, extra = true } = {}) => { const t = rt(d.cor, d.cur), c = d.cor, a = c.amounts[2]; return A(`left:60px;right:60px;top:${top}px;color:#fff`, `${chip(d)}<div style="font-weight:900;letter-spacing:-.05em;line-height:1;font-size:${fit(t, 880, 0.6, size)}px;margin-top:20px">${t}<span style="font-size:.26em;letter-spacing:0;margin-left:12px">${c.unit}</span></div><div style="font-weight:600;font-size:32px;margin-top:6px;color:#CFE0FF">por cada ${baseTxt(c)} ${c.fromUnit}</div>${extra ? `<div style="font-weight:700;font-size:34px;margin-top:14px">Con ${money(c, a)} tu contacto recibe <span style="color:${ORO}">${conv(d, a)} ${c.unit}</span></div>` : ""}`); };
const tabla = (d, st, montos) => { const c = d.cor, m = montos ?? [c.amounts[1], c.amounts[2]]; return A(st, `<div style="background:#fff;border-radius:26px;padding:12px 30px;box-shadow:0 16px 36px rgba(0,0,40,.3)">${m.map((a, i) => `<div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:34px;color:${AZ};padding:16px 0;${i ? "border-top:2px dashed #D8DDE8" : ""}"><span>${money(c, a)}</span><span style="color:${ROS}">${conv(d, a)} ${c.unit}</span></div>`).join("")}</div>`); };
const cta = (top, left = 60) => A(`left:${left}px;top:${top}px`, btn("COTIZA EN VEZMONEY.COM", { bg: ROS, size: 34, arrow: "#fff" }));
const logoTop = (top = 64) => logo("reversa_horizontal", 56, `left:60px;top:${top}px`);
const titulo = (t, top, size = 88, width = 800) => A(`left:60px;width:${width}px;top:${top}px;font-weight:900;letter-spacing:-.04em;line-height:1.02;font-size:${size}px;color:#fff;text-shadow:0 4px 24px rgba(0,0,40,.35)`, hl(t));

// ════════ HISTORIAS (1080 × 1920) ════════
export const storyFoto = (d, p) => page(`${foto(p.foto)}${veloFoto(1420)}${logoTop()}${copos([[900, 160, 64, 0.9], [780, 300, 38, 0.7], [140, 380, 46, 0.75]])}
  ${titulo(p.titulo, 700, 80, 960)}${bloqueTasa(d, 1030, { size: 190 })}${cta(1620)}`, AZ);
export const storyIcono = (d, p) => { const t = rt(d.cor, d.cur), c = d.cor;
  const deco = p.deco === "regalo" ? regalo(690, 560, 280, 250) : p.deco === "arbol" ? arbol(700, 480, 280) : bola(690, 430, 300, ROJO, `<div style="color:#fff;font-weight:900;font-size:46px;letter-spacing:-.03em">${c.unit}</div>`);
  return page(`${noche}${luces(130)}${logoTop(250)}${copos([[900, 300, 56, 0.85], [90, 760, 42, 0.7], [560, 190, 34, 0.7]])}
  ${titulo(p.titulo, 380, 92, 640)}${deco}
  ${bloqueTasa(d, 860, { size: 180, extra: false })}${tabla(d, "left:60px;right:60px;top:1290px")}${cta(1620)}`, AZ); };
export const storyCierre = (d, p) => { const f = p.faltan, mapa = p.ano ? "días para el " + p.ano : "días para Navidad";
  return page(`${p.foto ? foto(p.foto) + veloFoto(1380) : noche + luces(130)}${logoTop(p.foto ? 64 : 250)}${copos([[900, 300, 56, 0.85], [100, 700, 40, 0.7]])}
  ${calendario(60, p.foto ? 220 : 380, p.ano ? "Faltan" : "Faltan", f, mapa, !!p.ano)}
  ${A(`left:60px;right:60px;top:${p.foto ? 790 : 700}px;font-weight:900;letter-spacing:-.04em;line-height:1.05;font-size:72px;color:#fff`, hl(p.titulo))}
  ${A(`left:60px;right:60px;top:${p.foto ? 1030 : 960}px;font-weight:700;font-size:38px;color:#CFE0FF`, p.nota)}
  ${bloqueTasa(d, p.foto ? 1160 : 1090, { size: 150, extra: false })}${cta(1620)}`, AZ); };

// ════════ POSTS DEL FEED (1080 × 1350) ════════
const filasPaises = (lista, st) => A(st, `<div style="background:#fff;border-radius:28px;padding:10px 30px;box-shadow:0 18px 40px rgba(0,0,40,.3)">${lista.map((d, i) => { const t = rt(d.cor, d.cur); return `<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 0;${i ? "border-top:2px dashed #D8DDE8" : ""}"><div style="display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px;color:${AZ}">${pair(d.cor, 46, "#fff", ROS)}<span>${d.cor.toName}</span></div><div style="text-align:right"><div style="font-weight:900;font-size:44px;color:${AZ};letter-spacing:-.03em">${t} <span style="font-size:.5em;color:${ROS}">${d.cor.unit}</span></div><div style="font-weight:600;font-size:18px;color:#5D6574">por cada ${baseTxt(d.cor)} ${d.cor.fromUnit}</div></div></div>`; }).join("")}</div>`);
export const feedFoto = (d, p) => pageFeed(`${foto(p.foto)}${veloFoto(900)}${logoTop(50)}${copos([[900, 120, 56, 0.9], [820, 300, 34, 0.7]])}
  ${titulo(p.titulo, 470, 80, 940)}${bloqueTasa(d, 780, { size: 150 })}${cta(1210)}`, AZ);
export const feedTres = (lista, p) => pageFeed(`${foto(p.foto, "left:0;top:0;width:100%;height:760px")}${A("left:0;right:0;top:0;height:760px;background:linear-gradient(180deg,rgba(0,28,112,.35),rgba(0,28,112,0) 30%,rgba(0,28,112,.75))")}${A(`left:0;right:0;top:700px;bottom:0;background:${AZ}`)}
  ${logoTop(50)}${titulo(p.titulo, 470, 76, 900)}${filasPaises(lista, "left:50px;right:50px;top:790px")}${cta(1230, 50)}`, AZ);
export const feedIcono = (d, p) => pageFeed(`${noche}${luces(60)}${logoTop(150)}${copos([[900, 200, 54, 0.85], [60, 700, 40, 0.7]])}
  ${titulo(p.titulo, 250, 84, 600)}${arbol(740, 180, 270)}${calendario(60, 560, "Faltan", p.faltan, p.ano ? "días para el " + p.ano : "días para Navidad", !!p.ano)}
  ${A("left:340px;right:60px;top:560px;color:#fff", `${chip(d)}<div style="font-weight:900;letter-spacing:-.05em;line-height:1;font-size:${fit(rt(d.cor, d.cur), 640, 0.6, 130)}px;margin-top:16px">${rt(d.cor, d.cur)}<span style="font-size:.28em;margin-left:10px">${d.cor.unit}</span></div><div style="font-weight:600;font-size:26px;color:#CFE0FF;margin-top:6px">por cada ${baseTxt(d.cor)} ${d.cor.fromUnit}</div>`)}
  ${tabla(d, "left:60px;right:60px;top:900px")}${cta(1210)}`, AZ);
export const feedIconoTres = (lista, p) => pageFeed(`${noche}${p.ano ? confeti(40, 31, 1350) : luces(60)}${logoTop(150)}${copos([[900, 200, 54, 0.85]])}
  ${titulo(p.titulo, 250, 80, 640)}${arbol(740, 190, 250)}${filasPaises(lista, "left:50px;right:50px;top:560px")}
  ${A("left:50px;right:50px;top:1040px;display:flex;align-items:center;gap:22px;color:#fff;font-weight:800;font-size:38px", `<span style="background:#fff;color:${AZ};border-radius:18px;padding:10px 22px;font-weight:900;font-size:50px">${p.faltan}</span><span>${(p.faltan === 1 ? "día" : "días") + (p.ano ? " para el " + p.ano : " para Navidad")}</span>`)}${cta(1190, 50)}`, AZ);

// ════════ SALUDOS (sin tasa) ════════
export const saludoNavidad = () => pageFeed(`${foto("familia_arbol", "left:0;top:0;width:100%;height:100%")}${veloFoto(760)}${logo("reversa_horizontal", 64, "left:70px;top:60px")}
  ${A("left:70px;right:70px;top:640px;font-weight:900;font-size:110px;letter-spacing:-.045em;color:#fff;line-height:1", hl("¡Feliz {{Navidad}}!"))}
  ${A("left:70px;right:90px;top:800px;font-weight:600;font-size:38px;line-height:1.3;color:#E4ECFF", "Para los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia.")}
  ${A("left:70px;top:1180px;font-weight:700;font-size:30px;color:#CFE0FF", "— El equipo de VezMoney")}`, AZ);
export const saludoAno = (ano) => pageFeed(`${foto("abrazo_fuegos", "left:0;top:0;width:100%;height:100%")}${veloFoto(760)}${logo("reversa_horizontal", 64, "left:70px;top:60px")}
  ${A("left:70px;right:70px;top:640px;font-weight:900;font-size:110px;letter-spacing:-.045em;color:#fff;line-height:1", hl(`¡Feliz {{${ano}}}!`))}
  ${A("left:70px;right:90px;top:800px;font-weight:600;font-size:38px;line-height:1.3;color:#E4ECFF", "Gracias por cada envío de este año: detrás de cada uno había una familia. Al que viene lo esperamos con ganas, y que nos encuentre más cerca de los que queremos.")}
  ${A("left:70px;top:1180px;font-weight:700;font-size:30px;color:#CFE0FF", "— El equipo de VezMoney")}`, AZ);
