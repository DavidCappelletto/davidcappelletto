// Contatori anonimi delle app di David: configurazione condivisa tra raccolta e pagina /statistiche.
// Niente dati personali: solo quante volte succede qualcosa, per app e per giorno.

import { getStore } from "@netlify/blobs";
import { promises as fs } from "node:fs";
import path from "node:path";

// Per aggiungere un'app: una voce qui, poi Stats.add("evento") nel suo codice.
// "imbuto" sono i passi che fa una persona, in ordine (il primo è sempre "aperta"); "altri" sono i contatori di contorno.
export const APPS = {
  "mappa-ikigai": {
    nome: "Mappa Ikigai",
    link: "/ikigai/app",
    imbuto: [
      ["aperta", "App aperte"],
      ["accesso", "Entrati con la parola"],
      ["test_iniziato", "Test iniziati"],
      ["test_completato", "Test completati"],
    ],
    altri: [
      ["missione_creata", "Missioni create"],
      ["missione_fatta", "Missioni completate"],
      ["ripresa", "Ritorni al proprio cristallo"],
      ["chat", "Messaggi a Iki"],
      ["cristallo", "Cristalli esplorati"],
      ["parola_ko", "Parole d'ordine sbagliate"],
      ["limite", "Volte in cui Iki ha finito le energie"],
    ],
  },
};

export function eventiDi(app) {
  const a = APPS[app];
  return a ? [...a.imbuto, ...a.altri].map(([k]) => k) : [];
}

export function oggi() {
  return new Date().toISOString().slice(0, 10);
}

export function ultimiGiorni(n) {
  const out = [];
  const t = Date.now();
  for (let i = n - 1; i >= 0; i--) out.push(new Date(t - i * 86400000).toISOString().slice(0, 10));
  return out;
}

// Il sito vero scrive in "eventi"; anteprime e prove in locale in "eventi-anteprima",
// così i test non sporcano i numeri veri.
const PRODUZIONE = new Set(["davidcappelletto.it", "www.davidcappelletto.it"]);
export function nomeArchivio(req) {
  let host = "";
  try {
    host = (req.headers.get("x-forwarded-host") || req.headers.get("host") || new URL(req.url).host || "").toLowerCase();
  } catch {}
  host = host.split(":")[0];
  return PRODUZIONE.has(host) ? "eventi" : "eventi-anteprima";
}

// Archivio: Netlify Blobs sul sito, una cartella locale se EVENTI_LOCALE è impostata (solo per le prove).
// Si scrive solo aggiungendo chiavi nuove: nessun contatore riscritto, quindi niente conteggi persi
// se due persone mandano dati nello stesso momento.
export function archivio(nome) {
  const dir = process.env.EVENTI_LOCALE;
  if (dir) return archivioLocale(path.join(dir, nome));
  return getStore({ name: nome });
}

function archivioLocale(base) {
  const file = (k) => path.join(base, encodeURIComponent(k));
  return {
    async setJSON(k, v, opts = {}) {
      await fs.mkdir(base, { recursive: true });
      try {
        await fs.writeFile(file(k), JSON.stringify(v), { flag: opts.onlyIfNew ? "wx" : "w" });
        return { modified: true };
      } catch (e) {
        if (e.code === "EEXIST") return { modified: false };
        throw e;
      }
    },
    async get(k) {
      try {
        return JSON.parse(await fs.readFile(file(k), "utf8"));
      } catch {
        return null;
      }
    },
    async list({ prefix = "" } = {}) {
      let names = [];
      try {
        names = await fs.readdir(base);
      } catch {}
      const blobs = names.map((n) => ({ key: decodeURIComponent(n) })).filter((b) => b.key.startsWith(prefix));
      return { blobs, directories: [] };
    },
  };
}
