// Contatori anonimi delle app.
// POST: un'app manda un piccolo pacchetto di conteggi ({ app, eventi: { nome: n }, da }).
// GET:  la pagina /statistiche legge i totali per giorno, solo con la chiave STATS_KEY.
// Non si salva nulla che identifichi una persona: niente IP, niente cookie, niente testi.

import { createHash, timingSafeEqual } from "node:crypto";
import { APPS, archivio, eventiDi, nomeArchivio, oggi, ultimiGiorni } from "../../../lib/eventi.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const MAX_PER_EVENTO = 100;
const MAX_PACCHETTI_GIORNO = 300; // per connessione, per frenare gli abusi

/* ---------- limite di invii, solo in memoria ---------- */
const invii = new Map();
let inviiGiorno = "";
function puoInviare(req) {
  const g = oggi();
  if (g !== inviiGiorno) {
    invii.clear();
    inviiGiorno = g;
  }
  const ip =
    req.headers.get("x-nf-client-connection-ip") ||
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "sconosciuto";
  const k = createHash("sha256").update("eventi:" + ip).digest("hex").slice(0, 20);
  const n = invii.get(k) || 0;
  if (n >= MAX_PACCHETTI_GIORNO) return false;
  invii.set(k, n + 1);
  return true;
}

function pulisciFonte(v) {
  const s = String(v || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30);
  return s || "diretto";
}

/* ---------- raccolta ---------- */
export async function POST(req) {
  let body;
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new Response(null, { status: 400 });
  }
  const app = String(body?.app || "");
  if (!APPS[app]) return new Response(null, { status: 400 });
  const ammessi = new Set(eventiDi(app));
  const eventi = {};
  for (const [k, v] of Object.entries(body?.eventi || {})) {
    const n = Math.round(Number(v));
    if (ammessi.has(k) && Number.isFinite(n) && n > 0) eventi[k] = Math.min(n, MAX_PER_EVENTO);
  }
  if (!Object.keys(eventi).length) return new Response(null, { status: 204 });
  if (!puoInviare(req)) return new Response(null, { status: 429 });

  const voce = { e: eventi };
  if (eventi.aperta) voce.da = pulisciFonte(body?.da);
  const chiave = `${app}/${oggi()}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  try {
    await archivio(nomeArchivio(req)).setJSON(chiave, voce);
  } catch (e) {
    console.error("[eventi] salvataggio non riuscito:", e?.message || e);
    return new Response(null, { status: 503 });
  }
  return new Response(null, { status: 204 });
}

/* ---------- lettura per /statistiche ---------- */
function chiaveValida(req) {
  const attesa = process.env.STATS_KEY || "";
  const data = req.headers.get("x-chiave") || "";
  if (!attesa || !data) return false;
  const a = createHash("sha256").update(attesa).digest();
  const b = createHash("sha256").update(data).digest();
  return timingSafeEqual(a, b);
}

function somma(dest, src) {
  for (const [k, v] of Object.entries(src || {})) dest[k] = (dest[k] || 0) + v;
}

// Totali di un giorno. I giorni passati, una volta calcolati, si salvano come riepilogo
// e non si ricalcolano più; il giorno in corso si somma sempre da capo.
async function giorno(store, app, g, chiuso) {
  if (chiuso) {
    const fatto = await store.get(`riepilogo/${app}/${g}`, { type: "json" });
    if (fatto) return fatto;
  }
  const { blobs } = await store.list({ prefix: `${app}/${g}/` });
  const tot = { e: {}, da: {} };
  for (let i = 0; i < blobs.length; i += 25) {
    const parte = await Promise.all(blobs.slice(i, i + 25).map((b) => store.get(b.key, { type: "json" })));
    for (const v of parte) {
      if (!v) continue;
      somma(tot.e, v.e);
      if (v.da && v.e?.aperta) tot.da[v.da] = (tot.da[v.da] || 0) + v.e.aperta;
    }
  }
  if (chiuso) await store.setJSON(`riepilogo/${app}/${g}`, tot, { onlyIfNew: true });
  return tot;
}

export async function GET(req) {
  if (!process.env.STATS_KEY) return Response.json({ errore: "manca_chiave_sul_server" }, { status: 503, headers: NO_STORE });
  if (!chiaveValida(req)) return Response.json({ errore: "chiave_sbagliata" }, { status: 403, headers: NO_STORE });

  const url = new URL(req.url);
  const n = Math.min(90, Math.max(1, Number(url.searchParams.get("giorni")) || 30));
  const giorni = ultimiGiorni(n);
  // un giorno si chiude in un riepilogo solo da dopodomani: margine per gli invii arrivati a cavallo della mezzanotte
  const ieri = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const nome = url.searchParams.get("archivio") === "anteprima" ? "eventi-anteprima" : nomeArchivio(req);
  const store = archivio(nome);

  const apps = {};
  try {
    for (const [id, a] of Object.entries(APPS)) {
      const perGiorno = {};
      const fonti = {};
      const totali = {};
      for (const g of giorni) {
        const t = await giorno(store, id, g, g < ieri);
        perGiorno[g] = t.e;
        somma(totali, t.e);
        somma(fonti, t.da);
      }
      apps[id] = { nome: a.nome, link: a.link, imbuto: a.imbuto, altri: a.altri, totali, perGiorno, fonti };
    }
  } catch (e) {
    console.error("[eventi] lettura non riuscita:", e?.message || e);
    return Response.json({ errore: "archivio_non_disponibile" }, { status: 503, headers: NO_STORE });
  }
  return Response.json({ archivio: nome, giorni, apps }, { headers: NO_STORE });
}
