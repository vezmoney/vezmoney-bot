// navidad.mjs (skin) — diseños de la temporada de Navidad y fin de año de VezMoney (réplica del plan de SET, con la marca VezMoney).
// Paleta combinada: azul VezMoney + verde y rojo navideños (cada día/historia usa uno de los tres fondos), rosa de marca en el botón y los montos, dorado en los acentos.
// Íconos: un solo ícono 3D por pieza (Microsoft Fluent Emoji 3D, MIT, en assets/icons3d/nav-*.png); sin árboles/esferas/regalos dibujados.
// Sin emojis dentro de la imagen. La tasa NUNCA se redondea; los montos que recibe se truncan (conv).
import { A, ph, logo, btn, fit, rt, conv, money, pair, page, pageFeed, C } from "./_k.mjs";
import { baseTxt } from "../common.mjs";

const AZ = C.azul, AZ2 = C.vez, ROS = C.rosa, ORO = "#F5C45E", ROJO = "#E0302B";
export const TEMAS = {
  azul: { fondo: `radial-gradient(900px 700px at 85% 8%,#0A38B8 0,transparent 62%),linear-gradient(180deg,${AZ},${AZ2} 70%,#0A2A9A)`, veil: "0,28,112", base: AZ, cta: { bg: ROS, color: "#fff", arrow: AZ } },
  verde: { fondo: "radial-gradient(900px 700px at 85% 8%,#1B8A5A 0,transparent 62%),linear-gradient(180deg,#0A4F34,#0E6B45 70%,#0A4A31)", veil: "8,70,46", base: "#0A4F34", cta: { bg: ROS, color: "#fff", arrow: AZ } },
  rojo: { fondo: "radial-gradient(900px 700px at 85% 8%,#E2414A 0,transparent 62%),linear-gradient(180deg,#8E1B25,#C0262F 70%,#7C1620)", veil: "142,27,37", base: "#8E1B25", cta: { bg: "#fff", color: AZ, arrow: ROS } },
};
const tm = (t) => TEMAS[t] ?? TEMAS.azul;
const hl = (s) => String(s).replace(/\{\{(.+?)\}\}/g, (_, t) => `<span style="color:${ORO}">${t}</span>`);
const FOTO_POS = { cena_nochebuena: "50% 30%", decorando_arbol: "40% 40%", abrazo_arbol: "50% 40%", celular_arbol: "50% 35%", regalos_arbol: "50% 40%", familia_arbol: "50% 40%", brindis: "50% 30%", mama_hija_arbol: "60% 30%", reunidos_arbol: "50% 45%", videollamada: "50% 35%", nino_regalo: "50% 40%", nina_regalo: "50% 40%", foto_familia_arbol: "50% 40%", fuegos_artificiales: "50% 40%", bengalas_ano_nuevo: "50% 40%", abrazo_fuegos: "50% 40%" };
const foto = (n, st = "left:0;top:0;width:100%;height:100%") => ph(`nav_${n}.jpg`, FOTO_POS[n] ?? "50% 40%", st);

// ── adornos ───────────────────────────────────────────────────────────────
const copo = (x, y, s, o = 0.85) => `<svg style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;opacity:${o}" viewBox="-50 -50 100 100"><g stroke="#fff" stroke-width="6" stroke-linecap="round">${[0, 60, 120].map((r) => `<g transform="rotate(${r})"><line x1="0" y1="-44" x2="0" y2="44"/><line x1="0" y1="-30" x2="-12" y2="-40"/><line x1="0" y1="-30" x2="12" y2="-40"/><line x1="0" y1="30" x2="-12" y2="40"/><line x1="0" y1="30" x2="12" y2="40"/></g>`).join("")}</g></svg>`;
const copos = (l) => l.map(([x, y, s, o]) => copo(x, y, s, o)).join("");
const luces = (y, w = 1080) => { const cols = [ROJO, ORO, "#fff", ROS, "#5B8CFF"]; let p = "", b = ""; for (let i = 0; i <= 12; i++) { const x = (w / 12) * i, yy = y + (i % 2 ? 40 : 0); p += `${i ? "L" : "M"}${x},${yy} `; if (i) b += `<circle cx="${x - w / 24}" cy="${y + 26}" r="13" fill="${cols[i % 5]}" style="filter:drop-shadow(0 0 10px ${cols[i % 5]})"/>`; } return `<svg style="position:absolute;left:0;top:0" width="${w}" height="${y + 80}"><path d="${p}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="5"/>${b}</svg>`; };
const confeti = (n = 40, seed = 7, h = 1920) => { let s = seed, o = ""; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280); const cols = [ORO, ROS, "#fff", "#5B8CFF", ROJO]; for (let i = 0; i < n; i++) o += `<div style="position:absolute;left:${(r() * 1040).toFixed(0)}px;top:${(r() * (h - 200)).toFixed(0)}px;width:${8 + r() * 12}px;height:${14 + r() * 14}px;background:${cols[i % 5]};opacity:.85;transform:rotate(${(r() * 180).toFixed(0)}deg);border-radius:3px"></div>`; return o; };
// ícono 3D con un halo suave detrás
const icono3d = (name, x, y, size, rot = 0) => name ? `<div style="position:absolute;left:${x - size * 0.12}px;top:${y - size * 0.12}px;width:${size * 1.24}px;height:${size * 1.24}px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.24),rgba(255,255,255,0) 68%)"></div><img src="assets/icons3d/nav-${name}.png" style="position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;transform:rotate(${rot}deg);filter:drop-shadow(0 26px 30px rgba(0,0,0,.38))">` : "";
const calendario = (x, y, tope, n, etiqueta = "días para Navidad", dorado = false) => (n === 1 ? ((tope = "Falta"), (etiqueta = etiqueta.replace("días", "día"))) : 0, A(`left:${x}px;top:${y}px;width:230px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 22px 44px rgba(0,0,40,.4);text-align:center`, `<div style="background:${dorado ? ORO : ROJO};color:${dorado ? AZ : "#fff"};font-weight:800;font-size:26px;padding:10px 0">${tope}</div><div style="font-weight:900;font-size:110px;line-height:1.05;color:${AZ};letter-spacing:-.04em;padding-top:6px">${n}</div><div style="font-weight:700;font-size:23px;color:#5D6574;padding-bottom:16px">${etiqueta}</div>`));

// ── piezas de la tasa ─────────────────────────────────────────────────────
const noche = (t) => A(`inset:0;background:${tm(t).fondo}`);
// velo inferior para el texto + sombra superior para que el logo blanco se lea sobre fotos claras (fuegos, bengalas)
const veloFoto = (h, t) => A("left:0;right:0;top:0;height:420px;background:linear-gradient(180deg,rgba(0,0,25,.68),rgba(0,0,25,.42) 45%,rgba(0,0,25,0))") +
  A(`left:0;right:0;bottom:0;height:${h}px;background:linear-gradient(180deg,rgba(${tm(t).veil},0),rgba(${tm(t).veil},.84) 38%,${tm(t).base} 80%)`);
const chip = (d) => `<div style="display:inline-flex;align-items:center;gap:14px;background:#fff;color:${AZ};border-radius:999px;padding:12px 28px 12px 18px;font-weight:800;font-size:28px">${pair(d.cor, 42, "#fff", ROS)}<span>Tasa de las ${d.hh}</span></div>`;
const bloqueTasa = (d, top, { size = 170, extra = true } = {}) => { const t = rt(d.cor, d.cur), c = d.cor, a = c.amounts[2]; return A(`left:60px;right:60px;top:${top}px;color:#fff`, `${chip(d)}<div style="font-weight:900;letter-spacing:-.05em;line-height:1;font-size:${fit(t, 880, 0.6, size)}px;margin-top:20px">${t}<span style="font-size:.26em;letter-spacing:0;margin-left:12px">${c.unit}</span></div><div style="font-weight:600;font-size:32px;margin-top:6px;color:rgba(255,255,255,.82)">por cada ${baseTxt(c)} ${c.fromUnit}</div>${extra ? `<div style="font-weight:700;font-size:34px;margin-top:14px">Con ${money(c, a)} tu contacto recibe <span style="color:${ORO}">${conv(d, a)} ${c.unit}</span></div>` : ""}`); };
const tabla = (d, st, montos) => { const c = d.cor, m = montos ?? [c.amounts[1], c.amounts[2]]; return A(st, `<div style="background:#fff;border-radius:26px;padding:12px 30px;box-shadow:0 16px 36px rgba(0,0,40,.3)">${m.map((a, i) => `<div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:34px;color:${AZ};padding:16px 0;${i ? "border-top:2px dashed #D8DDE8" : ""}"><span>${money(c, a)}</span><span style="color:${ROS}">${conv(d, a)} ${c.unit}</span></div>`).join("")}</div>`); };
const cta = (top, left = 60, t = "azul") => A(`left:${left}px;top:${top}px`, btn("COTIZA EN VEZMONEY.COM", { bg: tm(t).cta.bg, color: tm(t).cta.color, size: 34, arrow: tm(t).cta.arrow }));
const logoTop = (top = 64) => logo("reversa_horizontal", 56, `left:60px;top:${top}px`);
const titulo = (t, top, size = 88, width = 800) => A(`left:60px;width:${width}px;top:${top}px;font-weight:900;letter-spacing:-.04em;line-height:1.02;font-size:${size}px;color:#fff;text-shadow:0 4px 24px rgba(0,0,40,.35)`, hl(t));

// ════════ HISTORIAS (1080 × 1920) ════════
export const storyFoto = (d, p) => page(`${foto(p.foto)}${veloFoto(1420, p.tema)}${logoTop()}${copos([[900, 160, 64, 0.9], [780, 300, 38, 0.7], [140, 380, 46, 0.75]])}
  ${titulo(p.titulo, 700, 80, 960)}${bloqueTasa(d, 1030, { size: 190 })}${cta(1620, 60, p.tema)}`, tm(p.tema).base);
export const storyIcono = (d, p) => page(`${noche(p.tema)}${luces(130)}${logoTop(250)}${copos([[900, 300, 56, 0.85], [90, 760, 42, 0.7], [560, 190, 34, 0.7]])}
  ${titulo(p.titulo, 380, 92, 600)}${icono3d(p.icono, 630, 400, 360, p.rot ?? 8)}
  ${bloqueTasa(d, 860, { size: 180, extra: false })}${tabla(d, "left:60px;right:60px;top:1290px")}${cta(1620, 60, p.tema)}`, tm(p.tema).base);
export const storyCierre = (d, p) => { const mapa = p.ano ? "días para el " + p.ano : "días para Navidad";
  return page(`${p.foto ? foto(p.foto) + veloFoto(1380, p.tema) : noche(p.tema) + luces(130)}${logoTop(p.foto ? 64 : 250)}${copos([[900, 300, 56, 0.85], [100, 700, 40, 0.7]])}
  ${calendario(60, p.foto ? 220 : 380, "Faltan", p.faltan, mapa, !!p.ano)}
  ${A(`left:60px;right:60px;top:${p.foto ? 790 : 700}px;font-weight:900;letter-spacing:-.04em;line-height:1.05;font-size:72px;color:#fff`, hl(p.titulo))}
  ${A(`left:60px;right:60px;top:${p.foto ? 1030 : 960}px;font-weight:700;font-size:38px;color:rgba(255,255,255,.85)`, p.nota)}
  ${bloqueTasa(d, p.foto ? 1160 : 1090, { size: 150, extra: false })}${cta(1620, 60, p.tema)}`, tm(p.tema).base); };

// ════════ POSTS DEL FEED (1080 × 1350) ════════
const filasPaises = (lista, st) => A(st, `<div style="background:#fff;border-radius:28px;padding:10px 30px;box-shadow:0 18px 40px rgba(0,0,40,.3)">${lista.map((d, i) => { const t = rt(d.cor, d.cur); return `<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 0;${i ? "border-top:2px dashed #D8DDE8" : ""}"><div style="display:flex;align-items:center;gap:16px;font-weight:800;font-size:34px;color:${AZ}">${pair(d.cor, 46, "#fff", ROS)}<span>${d.cor.toName}</span></div><div style="text-align:right"><div style="font-weight:900;font-size:44px;color:${AZ};letter-spacing:-.03em">${t} <span style="font-size:.5em;color:${ROS}">${d.cor.unit}</span></div><div style="font-weight:600;font-size:18px;color:#5D6574">por cada ${baseTxt(d.cor)} ${d.cor.fromUnit}</div></div></div>`; }).join("")}</div>`);
export const feedFoto = (d, p) => pageFeed(`${foto(p.foto)}${veloFoto(900, p.tema)}${logoTop(50)}${copos([[900, 120, 56, 0.9], [820, 300, 34, 0.7]])}
  ${titulo(p.titulo, 470, 80, 940)}${bloqueTasa(d, 780, { size: 150 })}${cta(1210, 60, p.tema)}`, tm(p.tema).base);
export const feedTres = (lista, p) => pageFeed(`${foto(p.foto, "left:0;top:0;width:100%;height:760px")}${A("left:0;right:0;top:0;height:760px;background:linear-gradient(180deg,rgba(0,0,40,.35),rgba(0,0,40,0) 30%,rgba(" + tm(p.tema).veil + ",.78))")}${A(`left:0;right:0;top:700px;bottom:0;background:${tm(p.tema).base}`)}
  ${logoTop(50)}${titulo(p.titulo, 470, 76, 900)}${filasPaises(lista, "left:50px;right:50px;top:790px")}${cta(1230, 50, p.tema)}`, tm(p.tema).base);
export const feedIcono = (d, p) => pageFeed(`${noche(p.tema)}${luces(60)}${logoTop(150)}${copos([[900, 200, 54, 0.85], [60, 700, 40, 0.7]])}
  ${titulo(p.titulo, 250, 84, 600)}${icono3d(p.icono, 720, 170, 270, p.rot ?? 8)}${calendario(60, 560, "Faltan", p.faltan, p.ano ? "días para el " + p.ano : "días para Navidad", !!p.ano)}
  ${A("left:340px;right:60px;top:560px;color:#fff", `${chip(d)}<div style="font-weight:900;letter-spacing:-.05em;line-height:1;font-size:${fit(rt(d.cor, d.cur), 640, 0.6, 130)}px;margin-top:16px">${rt(d.cor, d.cur)}<span style="font-size:.28em;margin-left:10px">${d.cor.unit}</span></div><div style="font-weight:600;font-size:26px;color:rgba(255,255,255,.82);margin-top:6px">por cada ${baseTxt(d.cor)} ${d.cor.fromUnit}</div>`)}
  ${tabla(d, "left:60px;right:60px;top:900px")}${cta(1210, 60, p.tema)}`, tm(p.tema).base);
export const feedIconoTres = (lista, p) => pageFeed(`${noche(p.tema)}${p.ano ? confeti(40, 31, 1350) : luces(60)}${logoTop(150)}${copos([[900, 200, 54, 0.85]])}
  ${titulo(p.titulo, 250, 80, 640)}${icono3d(p.icono, 740, 170, 250, p.rot ?? 8)}${filasPaises(lista, "left:50px;right:50px;top:560px")}
  ${A("left:50px;right:50px;top:1040px;display:flex;align-items:center;gap:22px;color:#fff;font-weight:800;font-size:38px", `<span style="background:#fff;color:${AZ};border-radius:18px;padding:10px 22px;font-weight:900;font-size:50px">${p.faltan}</span><span>${(p.faltan === 1 ? "día" : "días") + (p.ano ? " para el " + p.ano : " para Navidad")}</span>`)}${cta(1190, 50, p.tema)}`, tm(p.tema).base);

// ════════ SALUDOS (sin tasa) ════════
export const saludoNavidad = () => pageFeed(`${foto("familia_arbol", "left:0;top:0;width:100%;height:100%")}${veloFoto(760, "rojo")}${logo("reversa_horizontal", 64, "left:70px;top:60px")}${icono3d("santa-claus", 780, 120, 230, 8)}
  ${A("left:70px;right:70px;top:640px;font-weight:900;font-size:110px;letter-spacing:-.045em;color:#fff;line-height:1", hl("¡Feliz {{Navidad}}!"))}
  ${A("left:70px;right:90px;top:800px;font-weight:600;font-size:38px;line-height:1.3;color:#FFE9E9", "Para los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia.")}
  ${A("left:70px;top:1180px;font-weight:700;font-size:30px;color:#FFD9D9", "— El equipo de VezMoney")}`, tm("rojo").base);
export const saludoAno = (ano) => pageFeed(`${foto("abrazo_fuegos", "left:0;top:0;width:100%;height:100%")}${veloFoto(760, "azul")}${logo("reversa_horizontal", 64, "left:70px;top:60px")}${icono3d("clinking-glasses", 780, 120, 230, 8)}
  ${A("left:70px;right:70px;top:640px;font-weight:900;font-size:110px;letter-spacing:-.045em;color:#fff;line-height:1", hl(`¡Feliz {{${ano}}}!`))}
  ${A("left:70px;right:90px;top:800px;font-weight:600;font-size:38px;line-height:1.3;color:#E4ECFF", "Gracias por cada envío de este año: detrás de cada uno había una familia. Al que viene lo esperamos con ganas, y que nos encuentre más cerca de los que queremos.")}
  ${A("left:70px;top:1180px;font-weight:700;font-size:30px;color:#CFE0FF", "— El equipo de VezMoney")}`, tm("azul").base);
