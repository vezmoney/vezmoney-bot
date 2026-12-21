// avisos-horario.mjs — campaña de aviso del horario de fin de año 2026 (posts diarios e historias).
// Genera la PROPUESTA en preview/horario/ (no publica nada). Lanzar desde la raíz: node src/avisos-horario.mjs
import fs from "node:fs";
import { C, hl } from "./common.mjs";
import { renderPage, closeBrowser } from "./render.mjs";
import { story, feed, page, img, logoW, cta, paisStory, CIERRES, PAISES } from "./avisos.mjs";

const OUT = "preview/horario";
const TAGS = "#VezMoney #Remesas #EnviarDinero #RemesasInternacionales #Migrantes #EnvíoDeDinero #Chile #Venezuela";
const NAVY = "#001450";

// ── calendario oficial (usuario, 21-dic-2026) ──
const DIAS = [
  ["2026-12-24", "Jueves 24", "Nochebuena", "08:30 a 18:00"],
  ["2026-12-25", "Viernes 25", "Navidad", null],
  ["2026-12-26", "Sábado 26", "Horario normal", "08:30 a 16:00"],
  ["2026-12-31", "Jueves 31", "Fin de año", "08:30 a 18:00"],
  ["2027-01-01", "Viernes 1", "Año Nuevo", null],
  ["2027-01-02", "Sábado 2", "Horario normal", "08:30 a 16:00"],
];
const filas = (desde, size) => DIAS.filter(([d]) => d >= desde).map(([, dia, nota, hrs]) => `
  <div style="display:flex;align-items:center;justify-content:space-between;gap:20px;padding:${size * 0.36}px 0;border-top:2px solid rgba(255,255,255,.2)">
    <div><div class="m" style="font-weight:800;font-size:${size}px;line-height:1.1">${dia}</div><div style="font-weight:500;font-size:${size * 0.62}px;color:#BFD0FF">${nota}</div></div>
    ${hrs ? `<div class="m" style="font-weight:800;font-size:${size}px;white-space:nowrap">${hrs}</div>`
      : `<div class="m" style="font-weight:800;font-size:${size * 0.82}px;background:${C.rosa};border-radius:999px;padding:8px 28px">Cerrado</div>`}
  </div>`).join("");

const resalta = (s) => hl(s, "#A9C2FF");
const storyCal = (p) => page(1080, 1920, "story", `
  <div class="abs" style="left:0;top:0;width:1080px;height:980px;overflow:hidden">${img(p, "left:0;top:0;width:100%;height:100%")}</div>
  <div class="abs" style="left:0;top:0;width:1080px;height:980px;background:linear-gradient(to bottom,rgba(0,20,76,.62) 0%,rgba(0,20,76,.08) 28%,rgba(0,20,80,.7) 74%,${NAVY} 100%)"></div>
  ${logoW(64, "left:50%;top:86px;transform:translateX(-50%)")}
  <div class="abs" style="left:80px;right:80px;bottom:90px;color:#fff;display:flex;flex-direction:column;gap:22px">
    <div class="m" style="font-weight:900;font-size:88px;line-height:1.03;letter-spacing:-.035em">${resalta(p.titulo)}</div>
    <div>${filas(p.desde, 46)}</div>
    <div>${cta("COTIZA EN VEZMONEY.COM")}</div>
    <div class="m" style="display:flex;justify-content:space-between;font-weight:700;font-size:25px;color:rgba(255,255,255,.75)"><span>@vezmoneyoficial</span><span>vezmoney.com</span></div>
  </div>`);

const feedCal = (p) => {
  const n = DIAS.filter(([d]) => d >= p.desde).length, size = n > 4 ? 37 : 44, alto = n > 4 ? 430 : 600;
  return page(1080, 1350, "feed", `
  <div class="abs" style="left:0;top:0;width:1080px;height:${alto}px;overflow:hidden">${img(p, "left:0;top:0;width:100%;height:100%")}</div>
  <div class="abs" style="left:0;top:0;width:1080px;height:${alto}px;background:linear-gradient(to bottom,rgba(0,20,76,.58) 0%,rgba(0,20,76,.08) 34%,rgba(0,20,80,.78) 78%,${NAVY} 100%)"></div>
  ${logoW(58, "left:64px;top:56px")}
  <div class="abs" style="left:64px;right:64px;bottom:44px;color:#fff;display:flex;flex-direction:column;gap:18px">
    <div class="m" style="font-weight:900;font-size:68px;line-height:1.04;letter-spacing:-.035em">${resalta(p.titulo)}</div>
    <div>${filas(p.desde, size)}</div>
    <div style="display:flex;justify-content:space-between;align-items:center">${cta("COTIZA EN VEZMONEY.COM")}</div>
  </div>`);
};

// post de mensaje: foto grande y texto apilado desde abajo, con letra grande
const feedMsg = (p) => page(1080, 1350, "feed", `
  <div class="abs" style="left:0;top:0;width:1080px;height:980px;overflow:hidden">${img(p, "left:0;top:0;width:100%;height:100%")}</div>
  <div class="abs" style="left:0;top:0;width:1080px;height:980px;background:linear-gradient(to bottom,rgba(0,20,76,.60) 0%,rgba(0,20,76,.05) 24%,rgba(0,20,76,.18) 44%,rgba(0,20,80,.86) 72%,${NAVY} 100%)"></div>
  ${logoW(62, "left:64px;top:56px")}
  <div class="abs" style="left:64px;right:64px;bottom:50px;color:#fff;display:flex;flex-direction:column;gap:20px">
    <div class="m" style="font-weight:600;font-size:34px;color:#BFD0FF">${p.fecha}</div>
    <div class="m" style="font-weight:900;font-size:${p.titulo.length > 34 ? 80 : 94}px;line-height:1.02;letter-spacing:-.035em">${resalta(p.titulo)}</div>
    <div style="font-weight:500;font-size:37px;line-height:1.34;color:rgba(255,255,255,.92)">${p.motivo}</div>
    <div style="height:2px;background:rgba(255,255,255,.28)"></div>
    <div class="m" style="font-weight:800;font-size:52px;line-height:1.12;letter-spacing:-.02em">${resalta(p.mensaje)}</div>
    <div style="font-weight:600;font-size:34px;color:#DCE6FF">${p.detalle}</div>
    <div style="margin-top:8px">${cta("COTIZA EN VEZMONEY.COM")}</div>
  </div>`);

// ── posts especiales diarios (feed) ──
const FECHA = { "2026-12-21": "Lunes 21 de diciembre", "2026-12-22": "Martes 22 de diciembre", "2026-12-23": "Miércoles 23 de diciembre", "2026-12-24": "Jueves 24 de diciembre", "2026-12-25": "Viernes 25 de diciembre", "2026-12-26": "Sábado 26 de diciembre", "2026-12-27": "Domingo 27 de diciembre", "2026-12-28": "Lunes 28 de diciembre", "2026-12-29": "Martes 29 de diciembre", "2026-12-30": "Miércoles 30 de diciembre", "2026-12-31": "Jueves 31 de diciembre" };
const cap = (titulo, cuerpo) => `${titulo}\n\n${cuerpo}\n\n👉 Cotiza en vezmoney.com\n\n${TAGS} #FinDeAño`;
const NAV = "Jueves 24: 08:30 a 18:00\nViernes 25: cerrado\nSábado 26: horario normal, 08:30 a 16:00";
const ANO = "Jueves 31: 08:30 a 18:00\nViernes 1: cerrado\nSábado 2: horario normal, 08:30 a 16:00";

const POSTS = [
  { id: "F01", date: "2026-12-21", hora: "14:30", cal: true, desde: "2026-12-24", photo: "nav_decorando_arbol", pos: "50% 40%", titulo: "Así atendemos en **fin de año**", caption: cap("Anota nuestro horario de fin de año 🎄", `${NAV}\n\n${ANO}`) },
  { id: "F02", date: "2026-12-22", hora: "12:30", photo: "nav_cena_nochebuena", pos: "50% 30%", titulo: "Envía **con tiempo** para Nochebuena", motivo: "El jueves 24 atendemos hasta las 18:00 y el viernes 25 no operamos.", mensaje: "Faltan **2 días**", detalle: "Jueves 24: 08:30 a 18:00 · Viernes 25: cerrado", caption: cap("Faltan 2 días para Nochebuena 🎄", `Organiza tu envío con tiempo:\n${NAV}`) },
  { id: "F03", date: "2026-12-23", hora: "12:30", photo: "nav_videollamada", pos: "50% 35%", titulo: "**Mañana** cerramos a las 18:00", motivo: "Si quieres que tu familia cuente con tu envío esta Nochebuena, hazlo con tiempo.", mensaje: "Jueves 24: **08:30 a 18:00**", detalle: "Viernes 25: cerrado · Sábado 26: horario normal", caption: cap("Mañana, jueves 24, cerramos a las 18:00 ⏰", `Si quieres que tu familia cuente con tu envío esta Nochebuena, hazlo con tiempo.\n\n${NAV}`) },
  { id: "F04", date: "2026-12-24", hora: "12:30", photo: "nav_abrazo_arbol", pos: "50% 40%", titulo: "Hoy atendemos **hasta las 18:00**", motivo: "Feliz Nochebuena. Si te falta un envío, todavía estás a tiempo.", mensaje: "Mañana **no operamos**", detalle: "Volvemos el sábado 26, de 08:30 a 16:00.", caption: cap("Hoy atendemos hasta las 18:00 🎄💙", "Feliz Nochebuena. Si te falta un envío, todavía estás a tiempo.\n\nMañana, viernes 25, no operamos. Volvemos el sábado 26 de 08:30 a 16:00.") },
  { id: "F05", date: "2026-12-26", hora: "12:30", photo: "nav_foto_familia_arbol", pos: "50% 40%", titulo: "Volvimos en **horario normal**", motivo: "Hoy sábado 26 atendemos de 08:30 a 16:00.", mensaje: "Próxima fecha: **jueves 31**", detalle: "Ese día cerramos a las 18:00.", caption: cap("Ya volvimos 💙", `Hoy sábado 26 atendemos en horario normal, de 08:30 a 16:00.\n\nPara fin de año:\n${ANO}`) },
  { id: "F06", date: "2026-12-27", hora: "12:30", cal: true, desde: "2026-12-31", photo: "nav_fuegos_artificiales", pos: "50% 40%", titulo: "Así despedimos **el año**", caption: cap("Nuestro horario para despedir el año 🎆", ANO) },
  { id: "F07", date: "2026-12-28", hora: "12:30", photo: "nav_brindis", pos: "50% 30%", titulo: "Última semana: **planifica tu envío**", motivo: "El jueves 31 atendemos hasta las 18:00 y el viernes 1 no operamos.", mensaje: "Envía **con tiempo**", detalle: "Jueves 31: 08:30 a 18:00 · Viernes 1: cerrado", caption: cap("Última semana del año 🗓️", `Planifica tu envío:\n${ANO}`) },
  { id: "F08", date: "2026-12-29", hora: "12:30", photo: "nav_celular_arbol", pos: "50% 35%", titulo: "Faltan **2 días** para fin de año", motivo: "Envía desde el celular y deja ese pendiente listo antes del jueves 31.", mensaje: "Jueves 31: **hasta las 18:00**", detalle: "Viernes 1: cerrado · Sábado 2: 08:30 a 16:00", caption: cap("Faltan 2 días para fin de año 🎆", `Deja tu envío listo antes del jueves 31:\n${ANO}`) },
  { id: "F09", date: "2026-12-30", hora: "12:30", photo: "nav_bengalas_ano_nuevo", pos: "50% 40%", titulo: "**Mañana** cerramos a las 18:00", motivo: "Es el último día de atención del año. Que tu envío no quede para el 2027.", mensaje: "Jueves 31: **08:30 a 18:00**", detalle: "Viernes 1: cerrado · Sábado 2: horario normal", caption: cap("Mañana, jueves 31, cerramos a las 18:00 ⏰", `Es el último día de atención del año.\n\n${ANO}`) },
  { id: "F10", date: "2026-12-31", hora: "12:30", photo: "av_fuegos-1", pos: "50% 40%", titulo: "Hoy atendemos **hasta las 18:00**", motivo: "Gracias por acompañarnos todo este año.", mensaje: "Mañana **no operamos**", detalle: "Volvemos el sábado 2, de 08:30 a 16:00.", caption: cap("Hoy atendemos hasta las 18:00 🎆💙", "Gracias por acompañarnos todo este año.\n\nMañana, viernes 1, no operamos. Volvemos el sábado 2 de 08:30 a 16:00.") },
];

// ── historias (varias al día) ──  [id, fecha, hora, foto, título, texto, mensaje, detalle]  ·  "cal" = tabla de horarios
const D24 = "Jueves 24: 08:30 a 18:00 · Viernes 25: cerrado", D31 = "Jueves 31: 08:30 a 18:00 · Viernes 1: cerrado";
const H = [
  ["2026-12-21", "13:30", "cal", "nav_familia_arbol", "Horario de **fin de año**", "2026-12-24"],
  ["2026-12-21", "17:30", "av_arbol", "Faltan **3 días** para Nochebuena", "El jueves 24 atendemos hasta las 18:00.", "Envía **con tiempo**", D24],
  ["2026-12-22", "09:30", "av_mesa-navidad", "Faltan **2 días** para Nochebuena", "Deja tu envío listo antes de la cena.", "Envía **con tiempo**", D24],
  ["2026-12-22", "13:30", "cal", "nav_mama_hija_arbol", "Anota **estas fechas**", "2026-12-24"],
  ["2026-12-22", "17:30", "nav_regalos_arbol", "El 24 cerramos **a las 18:00**", "El viernes 25 no operamos.", "Volvemos **el sábado 26**", "Horario normal: 08:30 a 16:00"],
  ["2026-12-23", "09:30", "nav_foto_familia_arbol", "**Mañana** atendemos hasta las 18:00", "Es el último día antes de Navidad.", "Envía **con tiempo**", D24],
  ["2026-12-23", "13:30", "cal", "av_arbol2", "Navidad y **año nuevo**", "2026-12-24"],
  ["2026-12-23", "17:30", "nav_nina_regalo", "Que tu envío no espere **al 25**", "Ese día no operamos.", "Mañana **hasta las 18:00**", D24],
  ["2026-12-24", "11:30", "av_nochebuena", "Hoy cerramos **a las 18:00**", "Mañana, viernes 25, no operamos.", "Todavía **estás a tiempo**", "Volvemos el sábado 26, 08:30 a 16:00"],
  ["2026-12-24", "16:30", "nav_cena_nochebuena", "Queda **hora y media** para enviar", "Hoy atendemos hasta las 18:00.", "No lo dejes **para después**", "Volvemos el sábado 26, 08:30 a 16:00"],
  ["2026-12-25", "17:30", "fer_navidad", "Mañana volvemos en **horario normal**", "Sábado 26 de diciembre.", "De **08:30 a 16:00**", "Te esperamos"],
  ["2026-12-26", "12:30", "nav_abrazo_arbol", "Hoy, **horario normal**", "Sábado 26: atendemos de 08:30 a 16:00.", "Seguimos **atendiendo**", "El jueves 31 cerramos a las 18:00"],
  ["2026-12-26", "14:30", "cal", "nav_brindis", "Lo que viene en **fin de año**", "2026-12-31"],
  ["2026-12-27", "13:30", "cal", "av_amanecer", "La próxima **semana**", "2026-12-31"],
  ["2026-12-28", "09:30", "av_fuegos-2", "El 31 cerramos **a las 18:00**", "El viernes 1 de enero no operamos.", "Volvemos **el sábado 2**", "Horario normal: 08:30 a 16:00"],
  ["2026-12-28", "13:30", "cal", "nav_abrazo_fuegos", "Horario de **año nuevo**", "2026-12-31"],
  ["2026-12-28", "17:30", "nav_mama_hija_arbol", "Faltan **3 días** para fin de año", "Organiza tu envío desde ya.", "Envía **con tiempo**", D31],
  ["2026-12-29", "09:30", "nav_videollamada", "Faltan **2 días** para fin de año", "Que tu familia reciba el año contigo.", "Envía **con tiempo**", D31],
  ["2026-12-29", "13:30", "cal", "nav_brindis", "Anota **estas fechas**", "2026-12-31"],
  ["2026-12-29", "17:30", "nav_nino_regalo", "Envía **antes del 31**", "Ese día cerramos a las 18:00.", "El viernes 1 **no operamos**", "Volvemos el sábado 2, 08:30 a 16:00"],
  ["2026-12-30", "09:30", "fer_anonuevo", "**Mañana** atendemos hasta las 18:00", "Es el último día de atención del año.", "Envía **con tiempo**", D31],
  ["2026-12-30", "13:30", "cal", "av_fuegos-3", "Cierre de **año**", "2026-12-31"],
  ["2026-12-30", "17:30", "nav_celular_arbol", "Que tu envío no quede **para el 2027**", "Mañana atendemos hasta las 18:00.", "El viernes 1 **no operamos**", "Volvemos el sábado 2, 08:30 a 16:00"],
  ["2026-12-31", "11:30", "av_fuegos-1", "Hoy cerramos **a las 18:00**", "Mañana, viernes 1, no operamos.", "Todavía **estás a tiempo**", "Volvemos el sábado 2, 08:30 a 16:00"],
  ["2026-12-31", "16:30", "av_fuegos-2", "**Hora y media** para tu último envío del año", "Hoy atendemos hasta las 18:00.", "No lo dejes **para el 2027**", "Volvemos el sábado 2, 08:30 a 16:00"],
];
const HISTORIAS = H.map((h, i) => {
  const id = `H${String(i + 1).padStart(2, "0")}`, [date, hora] = h;
  if (h[2] === "cal") return { id, date, hora, cal: true, photo: h[3], pos: "50% 40%", titulo: h[4], desde: h[5] };
  return { id, date, hora, photo: h[2], pos: "50% 40%", size: 92, pill: "AVISO DE HORARIO", fecha: FECHA[date], titulo: h[3], texto: h[4], mensaje: h[5], detalle: h[6] };
});

// ── avisos que YA están programados en Metricool y deben reemplazarse con el horario nuevo ──
const VE = (d) => PAISES.find((p) => p.date === d && p.code === "VE");
const porId = (id) => CIERRES.find((p) => p.id === id);
const CORREGIDOS = [
  ["C01", "2026-12-24", "08:30", porId("2026-12-24_story-aviso-navidad")],
  ["C02", "2026-12-24", "13:00", { ...paisStory(VE("2026-12-24")), tipo: "story" }],
  ["C03", "2026-12-25", "08:30", porId("2026-12-25_story-navidad")],
  ["C04", "2026-12-25", "09:00", porId("2026-12-25_feed-navidad")],
  ["C05", "2026-12-26", "08:30", porId("2026-12-26_story-horario")],
  ["C06", "2026-12-31", "08:30", porId("2026-12-31_story-aviso-anonuevo")],
  ["C07", "2026-12-31", "13:00", { ...paisStory(VE("2026-12-31")), tipo: "story" }],
  ["C08", "2027-01-01", "08:30", porId("2027-01-01_story-anonuevo")],
  ["C09", "2027-01-01", "09:00", porId("2027-01-01_feed-anonuevo")],
  ["C10", "2027-01-02", "08:30", porId("2027-01-02_story-horario")],
];

fs.mkdirSync(OUT, { recursive: true });
const lista = [];
const R = async (p, tipo, html) => {
  const file = `${p.id}_${p.date}.jpg`;
  await renderPage(html, { width: 1080, height: tipo === "feed" ? 1350 : 1920, out: `${OUT}/${file}` });
  lista.push({ id: p.id, date: p.date, hora: p.hora, tipo, file, caption: p.caption ?? "" });
};
for (const p of POSTS) await R(p, "feed", p.cal ? feedCal(p) : feedMsg({ ...p, fecha: FECHA[p.date] }));
for (const p of HISTORIAS) await R(p, "story", p.cal ? storyCal(p) : story(p));
for (const [id, date, hora, p] of CORREGIDOS) await R({ id, date, hora, caption: p.caption }, p.tipo, p.tipo === "feed" ? feed(p) : story(p));
await closeBrowser();
fs.writeFileSync(`${OUT}/calendario.json`, JSON.stringify(lista, null, 2));
console.log("listas", lista.length);
