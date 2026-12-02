"use client";

/**
 * Hero della home: persona in primo piano e lavori veri accanto.
 * Usa /hero-bg.jpg (foto) e gli screenshot reali in /hero/.
 */
export default function CinematicHero({ t, work = [], onWhatsAppClick }) {

  return (
    <section id="top" aria-labelledby="hero-title" className="hp-hero">
      <div className="hp-photo">
        <img src="/opt/hero-david-1280.webp" srcSet="/opt/hero-david-768.webp 768w, /opt/hero-david-1280.webp 1280w" sizes="(max-width: 820px) 100vw, 70vw" alt="David Cappelletto" width="1280" height="720" fetchPriority="high" />
      </div>
      <div className="hp-fade" aria-hidden="true" />

      <div className="hp-shell">
        <div className="hp-copy">
          <p className="hp-kicker">{t.heroBadge}</p>
          <h1 id="hero-title" className="hp-title">
            <span>{t.heroTitleA}</span>
            <span className="hp-accent">{t.heroTitleB}.</span>
          </h1>
          <p className="hp-desc">{t.heroSubtitle}</p>
          <div className="hp-actions">
            <button type="button" className="hp-primary" onClick={onWhatsAppClick}>
              {t.heroBtn1} <span aria-hidden="true">↗</span>
            </button>
            <a className="hp-secondary" href="#come-lavoro">{t.heroBtn2}</a>
          </div>
          <p className="hp-note">{t.heroNote}</p>
          {work.length > 0 && (
            <div className="hp-work">
              <span className="hp-work-label">{t.heroWorkLabel}</span>
              <ul>
                {work.map((c) => (
                  <li key={c.slug}>
                    <a href={`/progetti/${c.slug}`}>{c.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="hp-screens" aria-hidden="true">
        <figure className="hp-maybe">
          <div className="hp-bar"><i /><i /><i /></div>
          <img src="/opt/hero-maybe.webp" alt="" width="220" height="267" decoding="async" />
        </figure>
        <figure className="hp-shot hp-shot-diama">
          <div className="hp-bar"><i /><i /><i /></div>
          <img src="/opt/hero-diama.webp" srcSet="/opt/hero-diama-280.webp 280w, /opt/hero-diama.webp 520w" sizes="(max-width: 820px) 34vw, 340px" alt="" width="520" height="325" decoding="async" />
        </figure>
        <figure className="hp-phone">
          <img src="/opt/hero-forma.webp" alt="" width="220" height="429" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
