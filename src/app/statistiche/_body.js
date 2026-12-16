"use client";

// Pagina privata con i contatori anonimi delle app. La chiave (STATS_KEY su Netlify)
// resta solo nel browser di chi la inserisce.

import { useCallback, useEffect, useState } from "react";

const CHIAVE_LOCALE = "dc_stats_chiave";
const TEAL = "#229C8F";
const PERIODI = [7, 30, 90];

const nf = new Intl.NumberFormat("it-IT");
const fmt = (n) => nf.format(n || 0);
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) + "%" : "—");
const giornoBreve = (g) => {
  const [, m, d] = g.split("-");
  return `${Number(d)}/${Number(m)}`;
};

function leggiChiave() {
  try {
    return window.localStorage.getItem(CHIAVE_LOCALE) || "";
  } catch {
    return "";
  }
}
function salvaChiave(v) {
  try {
    if (v) window.localStorage.setItem(CHIAVE_LOCALE, v);
    else window.localStorage.removeItem(CHIAVE_LOCALE);
  } catch {}
}

function Tile({ label, value, note }) {
  return (
    <div className="st-tile">
      <span className="st-tile-l">{label}</span>
      <strong className="st-tile-v">{value}</strong>
      {note && <span className="st-tile-n">{note}</span>}
    </div>
  );
}

function Imbuto({ app }) {
  const passi = app.imbuto.map(([k, l]) => ({ k, l, v: app.totali[k] || 0 }));
  const max = Math.max(1, ...passi.map((p) => p.v));
  const primo = passi[0].v;
  return (
    <div className="st-funnel" role="list">
      {passi.map((p, i) => (
        <div className="st-frow" role="listitem" key={p.k}>
          <span className="st-flab">{p.l}</span>
          <span className="st-ftrack" aria-hidden="true">
            <span className="st-fbar" style={{ width: `${(p.v / max) * 100}%` }} />
          </span>
          <span className="st-fval">
            {fmt(p.v)}
            {i > 0 && <small>{pct(p.v, primo)} delle aperture</small>}
          </span>
        </div>
      ))}
    </div>
  );
}

function Giorni({ app, giorni }) {
  const [hover, setHover] = useState(null);
  const valori = giorni.map((g) => ({ g, v: app.perGiorno[g]?.aperta || 0, t: app.perGiorno[g]?.test_completato || 0 }));
  const max = Math.max(1, ...valori.map((x) => x.v));
  const h = 140;
  const w = 100 / valori.length;
  return (
    <figure className="st-chart">
      <figcaption>App aperte al giorno</figcaption>
      <div className="st-plot" style={{ height: h }} onMouseLeave={() => setHover(null)}>
        <span className="st-grid" style={{ bottom: "50%" }} />
        <span className="st-gridlab" style={{ bottom: "50%" }}>{fmt(Math.round(max / 2))}</span>
        <span className="st-gridlab" style={{ bottom: "100%" }}>{fmt(max)}</span>
        {valori.map((x, i) => (
          <button
            type="button"
            key={x.g}
            className="st-col"
            style={{ left: `${i * w}%`, width: `${w}%` }}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            aria-label={`${giornoBreve(x.g)}: ${x.v} aperture, ${x.t} test completati`}
          >
            <span className="st-colbar" style={{ height: `${(x.v / max) * 100}%`, opacity: hover === null || hover === i ? 1 : 0.45 }} />
          </button>
        ))}
        {hover !== null && (
          <div className="st-tip" style={{ left: `${Math.min(80, Math.max(0, hover * w - 8))}%` }}>
            <strong>{giornoBreve(valori[hover].g)}</strong>
            <span>{fmt(valori[hover].v)} aperture</span>
            <span>{fmt(valori[hover].t)} test completati</span>
          </div>
        )}
      </div>
      <div className="st-xax">
        <span>{giornoBreve(giorni[0])}</span>
        <span>{giornoBreve(giorni[giorni.length - 1])}</span>
      </div>
    </figure>
  );
}

function Tabella({ app, giorni }) {
  const col = [...app.imbuto, ...app.altri];
  const righe = [...giorni].reverse().filter((g) => Object.keys(app.perGiorno[g] || {}).length);
  return (
    <details className="st-details">
      <summary>Tabella giorno per giorno</summary>
      {righe.length ? (
        <div className="st-tablewrap">
          <table className="st-table">
            <thead>
              <tr>
                <th>Giorno</th>
                {col.map(([k, l]) => (
                  <th key={k}>{l}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {righe.map((g) => (
                <tr key={g}>
                  <td>{giornoBreve(g)}</td>
                  {col.map(([k]) => (
                    <td key={k}>{fmt(app.perGiorno[g]?.[k])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="st-muted">Ancora nessun dato nel periodo.</p>
      )}
    </details>
  );
}

function SchedaApp({ app, giorni }) {
  const t = app.totali;
  const fonti = Object.entries(app.fonti).sort((a, b) => b[1] - a[1]);
  return (
    <section className="st-card">
      <header className="st-cardhead">
        <h2>{app.nome}</h2>
        <a href={app.link} target="_blank" rel="noopener noreferrer">Apri l&apos;app</a>
      </header>
      <div className="st-tiles">
        <Tile label="App aperte" value={fmt(t.aperta)} />
        <Tile label="Test completati" value={fmt(t.test_completato)} note={`${pct(t.test_completato, t.test_iniziato)} di chi lo inizia`} />
        <Tile label="Messaggi a Iki" value={fmt(t.chat)} />
        <Tile label="Missioni completate" value={fmt(t.missione_fatta)} note={`su ${fmt(t.missione_creata)} create`} />
      </div>
      <h3>Il percorso</h3>
      <Imbuto app={app} />
      <Giorni app={app} giorni={giorni} />
      <div className="st-two">
        <div>
          <h3>Altri numeri</h3>
          <ul className="st-list">
            {app.altri.map(([k, l]) => (
              <li key={k}>
                <span>{l}</span>
                <strong>{fmt(t[k])}</strong>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Da dove arrivano</h3>
          {fonti.length ? (
            <ul className="st-list">
              {fonti.map(([f, n]) => (
                <li key={f}>
                  <span>{f}</span>
                  <strong>{fmt(n)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p className="st-muted">Nessuna apertura nel periodo.</p>
          )}
        </div>
      </div>
      <Tabella app={app} giorni={giorni} />
    </section>
  );
}

function Confronto({ apps }) {
  const lista = Object.values(apps);
  if (lista.length < 2) {
    return <p className="st-muted st-hint">Quando aggiungi altre app, qui le vedi una accanto all&apos;altra.</p>;
  }
  const righe = [
    ["App aperte", (a) => fmt(a.totali.aperta)],
    ["Test o percorso completati", (a) => fmt(a.totali.test_completato)],
    ["Completamento", (a) => pct(a.totali.test_completato, a.totali.test_iniziato)],
    ["Ritorni", (a) => fmt(a.totali.ripresa)],
  ];
  return (
    <section className="st-card">
      <h2>Confronto tra app</h2>
      <div className="st-tablewrap">
        <table className="st-table">
          <thead>
            <tr>
              <th />
              {lista.map((a) => (
                <th key={a.nome}>{a.nome}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {righe.map(([l, f]) => (
              <tr key={l}>
                <td>{l}</td>
                {lista.map((a) => (
                  <td key={a.nome}>{f(a)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Statistiche() {
  const [chiave, setChiave] = useState("");
  const [bozza, setBozza] = useState("");
  const [periodo, setPeriodo] = useState(30);
  const [dati, setDati] = useState(null);
  const [stato, setStato] = useState("idle");

  /* eslint-disable react-hooks/set-state-in-effect -- la chiave sta nel browser, si legge dopo il montaggio */
  useEffect(() => {
    const k = leggiChiave();
    if (k) setChiave(k);
  }, []);

  const carica = useCallback(async () => {
    if (!chiave) return;
    setStato("loading");
    try {
      const res = await fetch(`/api/eventi?giorni=${periodo}`, { headers: { "x-chiave": chiave }, cache: "no-store" });
      const j = await res.json().catch(() => ({}));
      if (res.status === 403) {
        salvaChiave("");
        setChiave("");
        setStato("chiave_sbagliata");
        return;
      }
      if (!res.ok) {
        setStato(j.errore || "errore");
        return;
      }
      setDati(j);
      setStato("ok");
    } catch {
      setStato("errore");
    }
  }, [chiave, periodo]);

  useEffect(() => {
    carica();
  }, [carica]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function entra(e) {
    e.preventDefault();
    const v = bozza.trim();
    if (!v) return;
    salvaChiave(v);
    setChiave(v);
    setBozza("");
  }

  return (
    <main className="st">
      <header className="st-top">
        <div>
          <p className="st-eyebrow">PRIVATO</p>
          <h1>Statistiche delle app</h1>
          <p className="st-muted">Contatori anonimi: quante volte succede qualcosa, mai chi o cosa scrive. Giorni in ora UTC.</p>
        </div>
        {chiave && (
          <div className="st-controls">
            <div className="st-seg" role="group" aria-label="Periodo">
              {PERIODI.map((p) => (
                <button key={p} type="button" aria-pressed={periodo === p} onClick={() => setPeriodo(p)}>
                  {p} giorni
                </button>
              ))}
            </div>
            <button
              type="button"
              className="st-link"
              onClick={() => {
                salvaChiave("");
                setChiave("");
                setDati(null);
              }}
            >
              Esci
            </button>
          </div>
        )}
      </header>

      {!chiave ? (
        <form className="st-card st-login" onSubmit={entra}>
          <label htmlFor="st-k">Chiave delle statistiche</label>
          <input id="st-k" type="password" autoComplete="current-password" value={bozza} onChange={(e) => setBozza(e.target.value)} />
          <button type="submit">Entra</button>
          {stato === "chiave_sbagliata" && <p className="st-err">Chiave sbagliata.</p>}
        </form>
      ) : stato === "loading" && !dati ? (
        <p className="st-muted">Carico i numeri…</p>
      ) : stato !== "ok" && stato !== "loading" ? (
        <p className="st-err">
          {stato === "manca_chiave_sul_server"
            ? "Su Netlify manca la variabile STATS_KEY."
            : "Non riesco a leggere i numeri adesso. Riprova tra poco."}
        </p>
      ) : dati ? (
        <>
          {dati.archivio !== "eventi" && <p className="st-note">Stai guardando i numeri di prova (anteprime), non quelli del sito vero.</p>}
          <Confronto apps={dati.apps} />
          {Object.entries(dati.apps).map(([id, a]) => (
            <SchedaApp key={id} app={a} giorni={dati.giorni} />
          ))}
        </>
      ) : null}

      <style>{`
        .st{max-width:1040px;margin:0 auto;padding:40px 20px 80px;color:#142033}
        .st h1{font-size:clamp(28px,4vw,40px);letter-spacing:-.03em;margin:0 0 8px}
        .st h2{font-size:22px;letter-spacing:-.02em;margin:0}
        .st h3{font-size:15px;margin:26px 0 12px;color:#142033}
        .st-eyebrow{margin:0 0 8px;font-size:12px;font-weight:800;letter-spacing:.14em;color:#1E7E73}
        .st-muted{color:#607084;margin:0;line-height:1.5}
        .st-hint{margin:0 0 20px}
        .st-err{color:#B4233C;font-weight:600}
        .st-note{background:#FFF6DD;border:1px solid #F1DC9E;border-radius:10px;padding:10px 14px;margin:0 0 20px}
        .st-top{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:28px}
        .st-controls{display:flex;align-items:center;gap:14px}
        .st-seg{display:flex;border:1px solid #D8DFDF;border-radius:10px;overflow:hidden;background:#fff}
        .st-seg button{font:inherit;font-size:14px;border:0;background:none;padding:8px 12px;cursor:pointer;color:#142033}
        .st-seg button[aria-pressed="true"]{background:#14253C;color:#fff}
        .st-link{font:inherit;font-size:14px;border:0;background:none;color:#1E7E73;cursor:pointer;text-decoration:underline}
        .st-card{background:#fff;border:1px solid #D8DFDF;border-radius:16px;padding:24px;margin-bottom:24px}
        .st-cardhead{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
        .st-cardhead a{color:#1E7E73;font-size:14px}
        .st-login{display:grid;gap:10px;max-width:380px}
        .st-login label{font-weight:700;font-size:14px}
        .st-login input{font:inherit;font-size:16px;padding:11px 12px;border:1px solid #D8DFDF;border-radius:10px}
        .st-login button{font:inherit;font-weight:700;padding:12px;border:0;border-radius:10px;background:#14253C;color:#fff;cursor:pointer}
        .st-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:18px}
        .st-tile{border:1px solid #E6ECEC;border-radius:12px;padding:14px;display:grid;gap:4px}
        .st-tile-l{font-size:13px;color:#607084}
        .st-tile-v{font-size:30px;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
        .st-tile-n{font-size:12px;color:#607084}
        .st-funnel{display:grid;gap:10px}
        .st-frow{display:grid;grid-template-columns:180px 1fr 130px;gap:12px;align-items:center}
        .st-flab{font-size:14px}
        .st-ftrack{height:18px;position:relative}
        .st-fbar{position:absolute;left:0;top:0;bottom:0;min-width:2px;background:${TEAL};border-radius:0 4px 4px 0}
        .st-fval{font-weight:700;font-variant-numeric:tabular-nums;display:grid}
        .st-fval small{font-weight:400;color:#607084;font-size:12px}
        .st-chart{margin:28px 0 0}
        .st-chart figcaption{font-size:15px;font-weight:700;margin-bottom:12px}
        .st-plot{position:relative;margin-left:34px;border-bottom:1px solid #D8DFDF}
        .st-grid{position:absolute;left:0;right:0;height:1px;background:#EEF2F2}
        .st-gridlab{position:absolute;left:-34px;transform:translateY(50%);font-size:11px;color:#607084;width:30px;text-align:right}
        .st-col{position:absolute;bottom:0;top:0;border:0;padding:0 1px;background:none;cursor:default;display:flex;align-items:flex-end;justify-content:center}
        .st-col:focus-visible{outline:2px solid #14253C;outline-offset:1px}
        .st-colbar{display:block;width:100%;max-width:24px;background:${TEAL};border-radius:4px 4px 0 0;transition:opacity .12s}
        .st-tip{position:absolute;top:-6px;background:#14253C;color:#fff;border-radius:8px;padding:8px 10px;font-size:12px;display:grid;gap:2px;pointer-events:none;white-space:nowrap;z-index:2}
        .st-xax{display:flex;justify-content:space-between;margin-left:34px;font-size:11px;color:#607084;padding-top:6px}
        .st-two{display:grid;grid-template-columns:1fr 1fr;gap:28px}
        .st-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
        .st-list li{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #EEF2F2;padding-bottom:6px;font-size:14px}
        .st-list strong{font-variant-numeric:tabular-nums}
        .st-details{margin-top:24px}
        .st-details summary{cursor:pointer;font-weight:700;font-size:14px;color:#1E7E73}
        .st-tablewrap{overflow-x:auto;margin-top:12px}
        .st-table{border-collapse:collapse;font-size:13px;min-width:100%}
        .st-table th,.st-table td{text-align:right;padding:7px 10px;border-bottom:1px solid #EEF2F2;white-space:nowrap;font-variant-numeric:tabular-nums}
        .st-table th:first-child,.st-table td:first-child{text-align:left}
        .st-table th{color:#607084;font-weight:600}
        @media (max-width:760px){
          .st-tiles{grid-template-columns:repeat(2,1fr)}
          .st-frow{grid-template-columns:1fr 90px;row-gap:4px}
          .st-flab{grid-column:1/-1}
          .st-two{grid-template-columns:1fr}
        }
      `}</style>
    </main>
  );
}
