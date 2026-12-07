// musica.mjs — elige la pista de un video. Busca en assets/musica_local/ (solo en el PC de Francisco, NO se sube al repositorio, que es público)
// y en assets/musica/ (pistas del repositorio). La categoría «navidad» vive en la carpeta local; donde no exista (GitHub) cae a «gaita» y luego «positivo».
//   pista("navidad", idDeLaPieza, n)  →  ruta del mp3 o null   (n opcional: elige la pista navidad_n.mp3)
import fs from "node:fs";

const RESPALDO = { navidad: ["navidad", "gaita", "positivo"] };
export function pista(cat, id, n) {
  for (const c of RESPALDO[cat] ?? [cat]) {
    const archivos = ["assets/musica_local", "assets/musica"].flatMap((d) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.startsWith(c + "_") && f.endsWith(".mp3")).map((f) => `${d}/${f}`) : [])).sort();
    if (!archivos.length) continue;
    const elegida = n && archivos.find((f) => f.endsWith(`/${c}_${n}.mp3`));
    return elegida || archivos[[...id].reduce((a, x) => a + x.charCodeAt(0), 0) % archivos.length];
  }
  return null;
}
