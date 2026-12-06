// navidad.mjs — temporada de Navidad y fin de año de VezMoney (réplica del plan de SET del 3-dic-2026, con la marca VezMoney). Se activa en config.json → navidad.
// Historias: reemplaza 3 al día (la primera de la mañana, la del medio y la última). Días alternos: «2 fotos + 1 íconos» / «2 íconos + 1 fotos».
//   · primera = Chile → Venezuela · del medio = Colombia o Perú (alternan por día) · última = cierre con cuenta regresiva y horario de atención.
//   · 7 al 24 de diciembre: Navidad · 26 al 31: fin de año (cuenta regresiva al 2027).
// Paleta combinada (azul VezMoney + verde + rojo): el fondo rota entre los tres. Un ícono 3D por pieza (solo en las de «íconos»).
// Feed de las 10:00: post de temporada según CALENDARIO (título, foto/ícono y primera línea del texto). Uno (Venezuela) o tres (Venezuela + Perú + Colombia) según el día.
// Saludos de Nochebuena y 31 de diciembre: un post extra a las 12:00 (sin tasa).
import { getSeries } from "./data.mjs";
import { CORRIDORS } from "./common.mjs";
import { hoursNote } from "./info.mjs";
import { feedCaption } from "./juegos-bot.mjs";
import * as N from "./skins/navidad.mjs";

const getCor = async (k) => ({ ...(await getSeries(CORRIDORS[k].from, CORRIDORS[k].to)), cor: CORRIDORS[k] });
const DIA = 86400000, utc = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };

// fecha → [tipo de diseño, foto, título, primera línea del texto, ícono 3D (solo «icono»)]. {cierre} = hora de cierre del día (config → dayOverridesJuegos).
export const CALENDARIO = {
  "2026-12-07": ["icono", null, "Se encienden las {{velitas}}", "Se encienden las velitas y arranca la semana de Navidad 🕯️", "candle"],
  "2026-12-08": ["foto", "reunidos_arbol", "Que este año {{nadie falte en la mesa}}", "Que este año nadie falte en la mesa 🎄"],
  "2026-12-09": ["icono", null, "Un regalo que {{llega a casa}}", "El mejor regalo es el que llega a casa 🎁", "teddy-bear"],
  "2026-12-10": ["foto", "nino_regalo", "La emoción de lo que {{viene de lejos}}", "No hay emoción como abrir algo que viene de lejos 🎁"],
  "2026-12-11": ["icono", null, "El aguinaldo {{también viaja}}", "El aguinaldo también viaja: que llegue a los tuyos ✈️", "airplane"],
  "2026-12-12": ["foto", "foto_familia_arbol", "Navidad es {{estar cerca}}", "Navidad es estar cerca, aunque haya kilómetros de por medio 💙"],
  "2026-12-14": ["foto", "nina_regalo", "Lo mejor de diciembre {{se comparte}}", "Lo mejor de diciembre se comparte 🎁"],
  "2026-12-15": ["icono", null, "Tasas de {{Navidad}}", "Ya se siente la Navidad 🎅", "santa-claus"],
  "2026-12-16": ["foto", "abrazo_arbol", "Ese abrazo {{también se envía}}", "Ese abrazo también se envía 💙"],
  "2026-12-17": ["icono", null, "Se acerca la {{Nochebuena}}", "Se acerca la Nochebuena: ¿ya está todo listo en casa? 🔔", "bell"],
  "2026-12-18": ["foto", "regalos_arbol", "Que bajo el árbol {{haya tranquilidad}}", "Que bajo el árbol también haya tranquilidad 🎁"],
  "2026-12-19": ["icono", null, "Último sábado {{antes de Navidad}}", "Último sábado antes de Navidad (hoy atendemos hasta las 16:00) 🛷", "sled"],
  "2026-12-21": ["icono", null, "Semana de {{Navidad}}", "Llegó la semana de Navidad 🎄", "christmas-tree"],
  "2026-12-22": ["foto", "cena_nochebuena", "Para la cena de {{Nochebuena}}", "Para que en la cena de Nochebuena no falte nada 🎄"],
  "2026-12-23": ["foto", "celular_arbol", "Mañana es {{Nochebuena}}", "Mañana es Nochebuena 🎄"],
  "2026-12-24": ["icono", null, "¡Hoy es {{Nochebuena}}!", "¡Hoy es Nochebuena! Hoy atendemos hasta las {cierre} ⭐", "glowing-star"],
  "2026-12-26": ["icono", null, "Gracias por {{este 2026}}", "Gracias por acompañarnos este 2026 💙 (hoy atendemos hasta las {cierre})", "hugging-face"],
  "2026-12-28": ["foto", "brindis", "Gracias por este año, {{y por lo que viene}}", "Cada envío de este año tuvo detrás a una familia. Gracias por confiar en nosotros 💙"],
  "2026-12-29": ["icono", null, "2027, {{te esperamos con ganas}}", "Al 2027 lo esperamos con ganas 🎉", "party-popper"],
  "2026-12-30": ["foto", "fuegos_artificiales", "Despedimos el año, {{recibimos uno nuevo}}", "Despedimos el año y recibimos uno nuevo, más cerca de los que queremos ✨"],
  "2026-12-31": ["icono", null, "Último día {{del 2026}}", "Último día del año: hoy atendemos hasta las {cierre}. ¡Feliz 2027! 🥂", "clinking-glasses"],
};
const FOTOS_NAV = ["videollamada", "reunidos_arbol", "nino_regalo", "foto_familia_arbol", "abrazo_arbol", "regalos_arbol", "cena_nochebuena", "celular_arbol", "decorando_arbol", "familia_arbol", "mama_hija_arbol", "nina_regalo"];
const FOTOS_FIN = ["brindis", "mama_hija_arbol", "bengalas_ano_nuevo", "fuegos_artificiales", "abrazo_fuegos"];
const TEMAS = ["azul", "verde", "rojo", "azul", "rojo", "verde"]; // el fondo rota; cada historia del día toma uno distinto
// títulos de las historias: [texto, ícono 3D]
const TITULOS = {
  nav: { VE: [["Diciembre se vive en familia, {{aunque sea a distancia}}", "hugging-face"], ["Que este año {{nadie falte en la mesa}}", "tamale"], ["El aguinaldo {{también viaja}}", "airplane"], ["Un abrazo que {{llega a casa}}", "revolving-hearts"], ["Lo mejor de diciembre {{se comparte}}", "cookie"], ["Para la cena de {{Nochebuena}}", "pot-of-food"]],
    CO: [["Tu aguinaldo viaja a {{Colombia}}", "bell"], ["Noche de velitas, familia {{más cerca}}", "candle"], ["Para los buñuelos y {{la natilla}}", "pie"]], PE: [["Para el panetón de {{la familia}}", "bread"], ["Navidad en {{Perú}}, aunque estés lejos", "santa-claus"], ["Una Nochebuena {{más cerca de Perú}}", "glowing-star"]],
    cierre: ["Cierra el día con {{la tasa de Navidad}}", "Un día menos para {{estar juntos}}", "La familia se acompaña {{desde lejos}}"] },
  fin: { VE: [["Gracias por este año, {{y por lo que viene}}", "clinking-glasses"], ["Cerremos el año {{en familia}}", "revolving-hearts"], ["Despedimos el año, {{recibimos uno nuevo}}", "fireworks"]], CO: [["Un 2027 más cerca de {{Colombia}}", "party-popper"]], PE: [["Un 2027 más cerca de {{Perú}}", "confetti-ball"]],
    cierre: ["Despedimos el año, {{recibimos uno nuevo}}", "Un 2027 {{más cerca de los tuyos}}", "Gracias por este año {{juntos}}"] },
};
const pick = (l, i) => l[((i % l.length) + l.length) % l.length];

// Devuelve lo que cambia ese día, o null si no es temporada / está desactivado.
//   opts: { horas: [8..17] horas con publicación ese día, cerradas: closedDates, closing: hora de cierre especial, weekday }
export function temporada(date, cfg, { horas = [], cerradas = [], closing, weekday } = {}) {
  if (!cfg?.activa || date < cfg.desde || date > cfg.hasta) return null;
  let idx = -1; // índice de días con publicación (sin domingos ni días cerrados) para que la alternancia no se repita tras un día cerrado
  for (let u = utc(cfg.desde); u <= utc(date); u += DIA) { const dd = new Date(u), s = dd.toISOString().slice(0, 10); if (dd.getUTCDay() !== 0 && !cerradas.includes(s)) idx++; }
  const wd = weekday ?? new Date(utc(date)).getUTCDay(), fin = date >= "2026-12-26", T = fin ? TITULOS.fin : TITULOS.nav;
  const conFotos = idx % 2 === 0;
  const faltan = fin ? Math.round((utc("2027-01-01") - utc(date)) / DIA) : Math.round((utc("2026-12-25") - utc(date)) / DIA), ano = fin ? 2027 : null;
  const hs = [...new Set(horas)].sort((a, b) => a - b), first = hs[0], last = hs[hs.length - 1], mid = hs[Math.floor((hs.length - 1) / 2)];
  const listaFotos = fin ? FOTOS_FIN : FOTOS_NAV, fotoDe = (k) => listaFotos[(idx * 3 + k) % listaFotos.length], tema = (k) => TEMAS[(idx + k) % TEMAS.length];
  const stories = {};
  if (cfg.historias !== false && hs.length) {
    const rolFoto = { [first]: conFotos, [mid]: !conFotos, [last]: conFotos };
    stories[first] = async () => { const d = await getCor("CLVE"), [titulo, icono] = pick(T.VE, idx), usaFoto = rolFoto[first];
      return { id: `nav_${usaFoto ? "foto" : "icono"}_ve`, datas: [d], html: usaFoto ? N.storyFoto(d, { foto: fotoDe(0), titulo, tema: tema(0) }) : N.storyIcono(d, { titulo, icono, tema: tema(0) }) }; };
    if (mid !== first && mid !== last) stories[mid] = async () => { const k = idx % 2 === 0 ? "CO" : "PE", d = await getCor("CL" + k), [titulo, icono] = pick(T[k], Math.floor(idx / 2)), usaFoto = rolFoto[mid];
      return { id: `nav_${usaFoto ? "foto" : "icono"}_${k.toLowerCase()}`, datas: [d], html: usaFoto ? N.storyFoto(d, { foto: fotoDe(1), titulo, tema: tema(2) }) : N.storyIcono(d, { titulo, icono, tema: tema(2) }) }; };
    if (last !== first) stories[last] = async () => { const d = await getCor("CLVE"), titulo = pick(T.cierre, idx), usaFoto = rolFoto[last];
      return { id: `nav_cierre_${usaFoto ? "foto" : "icono"}`, datas: [d], html: N.storyCierre(d, { faltan, ano, titulo, nota: hoursNote(wd, last, closing), foto: usaFoto ? fotoDe(2) : null, tema: tema(4) }) }; };
  }
  const cal = cfg.posts === false ? null : CALENDARIO[date];
  let feed = null, linea = null;
  if (cal) {
    const [tipo, fotoN, tit, cap, icono] = cal, tres = [2, 4, 6].includes(wd);
    linea = cap.replace("{cierre}", closing ?? (wd === 6 ? "16:00" : "20:00"));
    feed = async () => {
      const d = await getCor("CLVE"), otros = tres ? [await getCor("CLPE"), await getCor("CLCO")] : null, p = { foto: fotoN, titulo: tit, faltan, ano, icono, tema: tema(1) };
      const html = tres ? (tipo === "foto" ? N.feedTres([d, ...otros], p) : N.feedIconoTres([d, ...otros], p)) : (tipo === "foto" ? N.feedFoto(d, p) : N.feedIcono(d, p));
      const base = feedCaption(d, otros), text = base.replace(/^Así está la tasa a las [^\n]*/, `${linea}\n\nAsí está la tasa a las ${d.hh}.`);
      return { id: `nav_feed_${tipo}_${tres ? "tres" : "uno"}`, datas: [d, ...(otros ?? [])], html, caption: text };
    };
  }
  // saludos: un post extra a las 12:00 los días 24 y 31
  let saludo = null;
  if (cfg.posts !== false && (date === "2026-12-24" || date === "2026-12-31")) {
    const nav = date === "2026-12-24";
    saludo = { hora: 12, html: nav ? N.saludoNavidad() : N.saludoAno(2027), caption: nav ? "¡Feliz Navidad! 🎄💙\n\nPara los que celebran lejos y para los que esperan en casa. Gracias por confiarnos lo más importante: tu familia.\n\n— El equipo de VezMoney\n\n#VezMoney #Navidad #FelizNavidad #Nochebuena #FamiliaALaDistancia"
      : "¡Feliz 2027! ✨💙\n\nGracias por cada envío de este año: detrás de cada uno había una familia. Al que viene lo esperamos con ganas, y que nos encuentre más cerca de los que queremos.\n\n— El equipo de VezMoney\n\n#VezMoney #FelizAñoNuevo #2027 #FamiliaALaDistancia" };
  }
  const etiqueta = `${fin ? "fin de año" : "Navidad"} · ${conFotos ? "2 fotos + 1 íconos" : "2 íconos + 1 fotos"}`;
  return { stories, feed, linea, saludo, etiqueta };
}
