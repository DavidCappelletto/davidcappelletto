"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Landing beta di FORMA Allenamento: stessa struttura di /ikigai, nei colori dell'app.
const PRIVACY = "/privacy";
const FORM_NAME = "beta-forma";

const screens = [
  { src: "/forma/screen-sessione.webp", alt: "FORMA: prepara la sessione" },
  { src: "/forma/screen-esercizi.webp", alt: "FORMA: catalogo esercizi" },
  { src: "/forma/screen-oggi.webp", alt: "FORMA: allenamento di oggi" },
];

const steps = [
  {
    n: "01",
    h: "Scegli il circuito",
    p: "Riscaldamento, macchinari, mobilità: apri l'allenamento di oggi e vedi subito cosa ti aspetta.",
    img: "/projects/forma-app/oggi.webp",
  },
  {
    n: "02",
    h: "Prepara la sessione",
    p: "Circuiti consecutivi o alternati, gruppi a colori. Gli esercizi si adattano durante il primo giro.",
    img: "/projects/forma-app/sessione.webp",
  },
  {
    n: "03",
    h: "Segui ogni esercizio",
    p: "60 esercizi illustrati, filtrabili per muscolo e attrezzo. Il calendario si ricorda cosa hai fatto.",
    img: "/projects/forma-app/esercizi.webp",
  },
];

const features = [
  "60 esercizi illustrati",
  "Filtri per scheda, muscolo e attrezzo",
  "Circuiti consecutivi o alternati",
  "Calendario e storico delle sessioni",
  "Si installa come app dal telefono",
  "Nessun account: i dati restano sul tuo telefono",
];

function encode(data) {
  return Object.keys(data).map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k])).join("&");
}

function BetaForm({ id }) {
  const [state, setState] = useState("idle");

  function fonteVisita() {
    try {
      const u = new URL(window.location.href);
      return (u.searchParams.get("utm_source") || u.searchParams.get("da") || "diretto").slice(0, 40);
    } catch {
      return "diretto";
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = {
      "form-name": FORM_NAME,
      "bot-field": f["bot-field"].value,
      nome: f.nome.value.trim(),
      email: f.email.value.trim(),
      consenso: f.consenso.checked ? "sì" : "",
      fonte: fonteVisita(),
    };
    if (!data.email || !data.consenso) return;
    setState("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      setState(res.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div className="fm-form fm-done" id={id}>
        <span className="fm-done-icon" aria-hidden="true">✓</span>
        <div>
          <strong>Sei dentro!</strong>
          <p>Ti scrivo appena la beta di FORMA è pronta. Intanto, riscaldamento.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="fm-form" id={id} onSubmit={onSubmit} name={FORM_NAME}>
      <p className="fm-form-title">Entra nella beta e provala tra i primi</p>
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <p className="fm-hp" aria-hidden="true">
        <label>Non compilare<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <label className="fm-field">
        <span>Nome</span>
        <input name="nome" type="text" autoComplete="given-name" placeholder="Come ti chiami?" maxLength={60} />
      </label>
      <label className="fm-field">
        <span>Email *</span>
        <input name="email" type="email" required autoComplete="email" placeholder="nome@email.it" maxLength={120} />
      </label>
      <label className="fm-check">
        <input name="consenso" type="checkbox" required />
        <span>
          Accetto di ricevere un&apos;email quando la beta di FORMA sarà disponibile e ho letto la{" "}
          <a href={PRIVACY} target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
        </span>
      </label>
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Invio…" : "Entra in Forma"}
      </button>
      {state === "error" && <p className="fm-err">Qualcosa non è andato. Riprova tra poco.</p>}
      <p className="fm-note">Niente spam: solo l&apos;invito alla beta. Puoi cancellarti quando vuoi.</p>
    </form>
  );
}

function PhoneSlides() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % screens.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="fm-phone" aria-label="Schermate dell'app FORMA">
      <div className="fm-screen">
        {screens.map((s, idx) => (
          <img key={s.src} src={s.src} alt={s.alt} width="393" height="867" className={idx === i ? "is-on" : ""} loading={idx === 0 ? "eager" : "lazy"} />
        ))}
      </div>
      <div className="fm-dots" aria-hidden="true">
        {screens.map((s, idx) => <i key={s.src} className={idx === i ? "is-on" : ""} />)}
      </div>
    </div>
  );
}

export default function FormaLanding() {
  return (
    <main className="fm" id="top">
      <div className="fm-head">
      <header className="fm-top">
        <a href="#top" className="fm-home" aria-label="FORMA"><img src="/forma/icon.svg" alt="" width="36" height="36" /><span>Forma<b>.</b></span></a>
        <a href="#beta" className="fm-top-cta">Entra nella beta</a>
      </header>

      <section className="fm-hero">
        <div className="fm-hero-copy">
          <p className="fm-eyebrow">FORMA ALLENAMENTO · BETA</p>
          <h1>La scheda della palestra, finalmente sul telefono.</h1>
          <p className="fm-lead">
            Circuiti guidati, 60 esercizi illustrati e un calendario che si ricorda cosa hai fatto. Niente fotocopia
            in mano, niente account da creare.
          </p>
          <BetaForm id="beta" />
        </div>
        <PhoneSlides />
      </section>
      </div>

      <section className="fm-section">
        <p className="fm-eyebrow fm-eyebrow-dark">COME FUNZIONA</p>
        <h2>Apri, scegli, allenati</h2>
        <div className="fm-steps">
          {steps.map((s) => (
            <article key={s.n} className="fm-step">
              <img src={s.img} alt={s.h} loading="lazy" width="1600" height="1000" />
              <span>{s.n}</span>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fm-section fm-features">
        <div>
          <p className="fm-eyebrow fm-eyebrow-dark">COSA TROVI</p>
          <h2>Tutto quello che serve tra una serie e l&apos;altra</h2>
          <p>
            FORMA è nata per allenarsi senza la scheda di carta in mano. È una web app: la apri dal browser, la
            aggiungi alla schermata Home e la usi come un&apos;app. La beta serve a rifinirla con chi si allena
            davvero.
          </p>
        </div>
        <ul className="fm-list">
          {features.map((f) => (
            <li key={f}><i aria-hidden="true">✓</i>{f}</li>
          ))}
        </ul>
      </section>

      <section className="fm-final">
        <h2>Entra in Forma</h2>
        <p>Lascia la tua email: ti scrivo quando la beta è pronta da provare.</p>
        <BetaForm id="beta-2" />
      </section>

      <footer className="fm-foot">
        <p>
          FORMA è ideata e sviluppata da <Link href="/">David Cappelletto</Link> ·{" "}
          <Link href="/progetti/forma-allenamento">Il progetto</Link> ·{" "}
          <a href={PRIVACY} target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        </p>
        <p className="fm-disclaimer">FORMA non sostituisce un istruttore: in caso di dubbi sull&apos;esecuzione o di dolore, chiedi a un professionista.</p>
      </footer>

      <style>{`
        .fm{--ink:#16233d;--muted:#5d6b85;--blue:#445fe8;--blue2:#536af0;--deep:#1c2b63;--line:#e3e9f5;--soft:#f5f7fb;--lime:#D7FF5A;
          position:relative;min-height:100vh;background:var(--soft);color:var(--ink);overflow:hidden;font-family:var(--font-dm),system-ui,sans-serif}
        .fm>*{position:relative}
        .fm-head{position:relative;overflow:hidden;background:radial-gradient(900px 600px at 80% 0%,rgba(120,143,249,.55),transparent 60%),linear-gradient(150deg,#1c2b63 0%,#2c3d82 35%,#445fe8 100%)}
        .fm-head:before{content:"";position:absolute;right:-120px;top:-140px;width:520px;height:520px;border-radius:50%;border:60px solid rgba(255,255,255,.06);pointer-events:none}
        .fm-head>*{position:relative}
        .fm-top{display:flex;justify-content:space-between;align-items:center;width:min(1160px,92vw);margin:0 auto;padding:22px 0}
        .fm-home{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:800;font-size:22px;letter-spacing:-.04em}.fm-home img{border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.25)}.fm-home b{color:var(--lime)}
        .fm-top-cta{color:var(--ink);background:var(--lime);text-decoration:none;font-weight:800;font-size:13px;padding:9px 14px;border-radius:999px}
        .fm-hero{width:min(1160px,92vw);margin:0 auto;padding:24px 0 80px;display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center;color:#fff}
        .fm-eyebrow{margin:0 0 14px;color:#C9D3FF;font-size:12px;font-weight:800;letter-spacing:.16em}
        .fm-eyebrow-dark{color:var(--blue)}
        .fm h1{font-size:clamp(40px,5.4vw,66px);line-height:1;letter-spacing:-.045em;margin:0 0 20px}
        .fm-lead{color:#D5DDFF;font-size:19px;line-height:1.6;margin:0 0 28px;max-width:560px}
        .fm-phone{justify-self:center;display:grid;justify-items:center;gap:14px}
        .fm-screen{position:relative;width:min(320px,76vw);aspect-ratio:393/867;border-radius:42px;padding:10px;background:linear-gradient(150deg,#e9edf8,#c5cde3 45%,#f4f6fb);box-shadow:0 40px 90px rgba(10,20,60,.45),inset 0 0 0 2px rgba(255,255,255,.6)}
        .fm-screen img{position:absolute;inset:10px;width:calc(100% - 20px);height:calc(100% - 20px);object-fit:cover;object-position:top;border-radius:33px;opacity:0;transform:scale(1.02);transition:opacity .7s ease,transform .7s ease;background:#f8faff}
        .fm-screen img.is-on{opacity:1;transform:none}
        .fm-dots{display:flex;gap:6px}.fm-dots i{width:8px;height:8px;border-radius:999px;background:rgba(255,255,255,.35);transition:width .3s ease,background .3s ease}.fm-dots i.is-on{width:22px;background:var(--lime)}
        .fm-form{display:grid;gap:12px;max-width:520px;padding:22px;border-radius:20px;background:#fff;color:var(--ink);box-shadow:0 24px 60px rgba(10,20,60,.28)}
        .fm-form-title{margin:0 0 2px;font-weight:800;font-size:18px}
        .fm-field{display:grid;gap:6px}
        .fm-field span{font-size:12px;font-weight:700;color:var(--muted)}
        .fm-field input{font:inherit;font-size:16px;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:12px 14px;outline:none;transition:border-color .2s ease,box-shadow .2s ease,background .2s ease}
        .fm-field input:focus{border-color:var(--blue);background:#fff;box-shadow:0 0 0 3px rgba(68,95,232,.18)}
        .fm-check{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.45;color:var(--muted)}
        .fm-check input{margin-top:3px;width:17px;height:17px;accent-color:var(--blue);flex:none}
        .fm-check a,.fm-foot a{color:var(--blue)}
        .fm-form button{font:inherit;font-weight:800;font-size:16px;color:#fff;background:var(--blue);border:0;border-radius:12px;padding:14px 18px;cursor:pointer;box-shadow:0 9px 20px rgba(52,93,229,.3);transition:transform .15s ease,box-shadow .15s ease,background .15s ease}
        .fm-form button:hover{transform:translateY(-2px);background:#3a54d8;box-shadow:0 12px 26px rgba(52,93,229,.4)}
        .fm-form button:disabled{opacity:.6;cursor:default;transform:none}
        .fm-note{margin:0;font-size:12px;color:var(--muted)}
        .fm-err{margin:0;font-size:13px;color:#d6336c}
        .fm-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
        .fm-done{display:flex;gap:16px;align-items:center}
        .fm-done-icon{display:grid;place-items:center;flex:none;width:52px;height:52px;border-radius:50%;background:#e9f9f1;color:#24a06b;font-size:24px;font-weight:900}
        .fm-done strong{font-size:20px}
        .fm-done p{margin:4px 0 0;color:var(--muted);line-height:1.5}
        .fm-section{width:min(1160px,92vw);margin:0 auto;padding:72px 0;border-top:1px solid var(--line)}
        .fm-head+.fm-section{border-top:0}
        .fm h2{font-size:clamp(28px,3.4vw,42px);line-height:1.1;letter-spacing:-.035em;margin:0 0 28px}
        .fm-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
        .fm-step{border:1px solid var(--line);border-radius:20px;overflow:hidden;background:#fff;padding-bottom:22px;box-shadow:0 5px 24px rgba(61,85,144,.06);transition:transform .2s ease,box-shadow .2s ease}
        .fm-step:hover{transform:translateY(-4px);box-shadow:0 14px 34px rgba(61,85,144,.12)}
        .fm-step img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;display:block}
        .fm-step span{display:block;margin:18px 20px 6px;color:var(--blue);font-weight:800;font-size:12px;letter-spacing:.12em}
        .fm-step h3{margin:0 20px 8px;font-size:20px;letter-spacing:-.02em}
        .fm-step p{margin:0 20px;color:var(--muted);line-height:1.55;font-size:15px}
        .fm-features{display:grid;grid-template-columns:1.1fr .9fr;gap:48px;align-items:center}
        .fm-features p{color:var(--muted);font-size:17px;line-height:1.65;margin:0}
        .fm-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
        .fm-list li{display:flex;align-items:center;gap:12px;padding:14px 16px;border:1px solid var(--line);border-left:4px solid var(--blue);border-radius:14px;background:#fff;font-weight:700}
        .fm-list i{display:grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;background:#eef2ff;color:var(--blue);font-size:12px;font-style:normal;font-weight:900}
        .fm-final{display:grid;justify-items:center;text-align:center;padding:72px 4vw;background:linear-gradient(150deg,#1c2b63 0%,#2c3d82 40%,#445fe8 100%);color:#fff}
        .fm-final h2{margin-bottom:10px}
        .fm-final>p{margin:0 0 26px;color:#D5DDFF;font-size:17px}
        .fm-final .fm-form{text-align:left;width:100%}
        .fm-foot{width:min(1160px,92vw);margin:0 auto;padding:28px 0 40px;color:var(--muted);font-size:13px}
        .fm-foot p{margin:0 0 8px}
        .fm-disclaimer{font-size:12px;opacity:.85}
        @media (prefers-reduced-motion:reduce){.fm-screen img{transition:none}}
        @media (max-width:860px){
          .fm-hero{grid-template-columns:1fr;gap:36px;padding-top:8px;padding-bottom:56px}
          .fm-phone{order:2}
          .fm-screen{width:min(270px,70vw)}
          .fm-lead{font-size:17px}
          .fm-steps{grid-template-columns:1fr}
          .fm-features{grid-template-columns:1fr;gap:24px}
          .fm-section{padding:48px 0}
          .fm-final{padding:52px 4vw}
        }
      `}</style>
    </main>
  );
}
