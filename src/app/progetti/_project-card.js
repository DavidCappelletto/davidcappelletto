"use client";

import Link from "next/link";
import { getStatus, localizeCaseStudy } from "./_data";

const statusNotes = {
  online: { it: "Attivo", en: "Live" },
  done: { it: "Caso pronto", en: "Case ready" },
  progress: { it: "In corso", en: "WIP" },
  preview: { it: "Pronto", en: "Ready" },
  idea: { it: "Prototipo", en: "Prototype" },
};

// Miniature leggere (760px) generate per le card; le immagini originali restano per le pagine progetto
const cardThumbs = new Set(["azienda-hvac", "maybe-design", "infermiera-althea", "tre-tasti", "forma-allenamento", "forma", "geofire", "palestra-white-label", "mappa-ikigai"]);

const readMoreLabels = { it: "Leggi il progetto →", en: "Read the case study →" };

// Unica fonte dei dati della card: _data.js. Il blocco `card` di ogni lingua
// può sovrascrivere tag, place, facts, status e note; altrimenti si usano i campi del progetto.
export function getCardData(project, lang = "it") {
  const item = localizeCaseStudy(project, lang);
  const card = item.card || {};
  const status = getStatus(project, lang);
  return {
    slug: item.slug,
    title: item.shortTitle || item.title,
    tag: card.tag || item.tag,
    place: card.place || item.place,
    facts: (card.facts || item.facts || []).slice(0, 3),
    image: cardThumbs.has(item.slug) ? `/cards/${item.slug}.webp` : item.cardImage || item.imageSrc,
    imageSet: cardThumbs.has(item.slug) ? `/cards/${item.slug}-380.webp 380w, /cards/${item.slug}.webp 760w` : undefined,
    statusLabel: card.status || status.label,
    statusNote: card.note || (statusNotes[project.status] || statusNotes.idea)[lang] || "",
    statusColor: status.color,
    progress: item.cardProgress ?? status.progress,
    appLink: item.appLink,
    appLinkLabel: item.appLinkLabel,
  };
}

export default function ProjectCard({ project, lang = "it", variant = "full", readMore }) {
  const c = getCardData(project, lang);
  const full = variant === "full";
  return (
    <article className={`pcard pcard-${variant}`}>
      <Link href={`/progetti/${c.slug}`} aria-label={c.title} className="pcard-link" />
      <div className="pcard-media">
        <img
          src={c.image}
          srcSet={c.imageSet}
          sizes={full ? "(max-width: 767px) 46vw, (max-width: 1099px) 45vw, 300px" : "(max-width: 767px) 46vw, 380px"}
          alt={c.title}
          width={760}
          height={475}
          decoding="async"
          loading="lazy"
          onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
        />
      </div>
      <div className="pcard-body">
        <div className="pcard-status" style={{ "--pcard-status": c.statusColor, "--pcard-progress": `${c.progress}%` }}>
          <div><span>{c.statusLabel}</span><span>{c.statusNote}</span></div>
          <i />
        </div>
        <p className="pcard-tag">{c.tag}</p>
        <h3 className="pcard-title">{c.title}</h3>
        {c.place && <p className="pcard-place">{c.place}</p>}
        {full && c.facts.length > 0 && (
          <ul className="pcard-facts">
            {c.facts.map((fact) => (
              <li key={fact}><span aria-hidden="true">✓</span>{fact}</li>
            ))}
          </ul>
        )}
        <div className="pcard-actions">
          <span className="pcard-more">{readMore || readMoreLabels[lang] || readMoreLabels.it}</span>
          {full && c.appLink && (
            <a className="pcard-app" href={c.appLink} target="_blank" rel="noopener noreferrer">{c.appLinkLabel}</a>
          )}
        </div>
      </div>
    </article>
  );
}
