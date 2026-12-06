// muestra-navidad.mjs — renderiza el calendario de temporada (posts de cada día + historias de algunos días + saludos) → preview/navidad/
//   node src/muestra-navidad.mjs [--historias]   (sin publicar nada; usa la tasa real del momento)
import fs from "node:fs";
import { renderPage, closeBrowser } from "./render.mjs";
import { temporada } from "./navidad.mjs";

const cfg = JSON.parse(fs.readFileSync("config.json", "utf8")), tcfg = { ...cfg.navidad, activa: true };
const out = "preview/navidad"; fs.mkdirSync(out, { recursive: true });
const diasHist = process.argv.includes("--historias") ? ["2026-12-07", "2026-12-08", "2026-12-14", "2026-12-17", "2026-12-24", "2026-12-26", "2026-12-29"] : [];
for (let t = Date.UTC(2026, 11, 7); t <= Date.UTC(2026, 11, 31); t += 86400000) {
  const d = new Date(t), date = d.toISOString().slice(0, 10), wd = d.getUTCDay();
  if (wd === 0 || (cfg.closedDates ?? []).includes(date)) continue;
  const ov = cfg.dayOverridesJuegos?.[date] ?? {}, slots = ov.slots ?? cfg.slotsJuegos.filter((s) => s.days.includes(wd));
  const nav = temporada(date, tcfg, { horas: slots.map((s) => s.hour), cerradas: cfg.closedDates ?? [], closing: ov.closing, weekday: wd });
  if (nav.feed) { const p = await nav.feed(); await renderPage(p.html, { width: 1080, height: 1350, out: `${out}/post_${date}.jpg` }); fs.writeFileSync(`${out}/post_${date}.txt`, p.caption); }
  if (nav.saludo) await renderPage(nav.saludo.html, { width: 1080, height: 1350, out: `${out}/saludo_${date}.jpg` });
  if (diasHist.includes(date)) for (const [hora, fn] of Object.entries(nav.stories)) { const p = await fn(); await renderPage(p.html, { width: 1080, height: 1920, out: `${out}/hist_${date}_${hora}.jpg` }); }
}
await closeBrowser();
console.log("listo");
