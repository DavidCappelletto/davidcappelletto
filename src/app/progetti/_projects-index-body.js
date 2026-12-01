"use client";

import { caseStudies, categoryLabels, colors } from "./_data";
import { SiteHeader, SiteFooter, SiteContactSection, LangProvider, useLang } from "./_site-parts";
import ProjectCard from "./_project-card";

const ui = {
  it: {
    tag: "Portfolio",
    title: "Progetti diversi, stati leggibili.",
    intro: "Clienti, prodotti, soluzioni replicabili e prototipi sono presentati per ciò che sono davvero.",
    readMore: "Leggi il progetto →",
    counts: (n) => `${n} ${n === 1 ? "progetto" : "progetti"}`,
  },
  en: {
    tag: "Portfolio",
    title: "Different projects, readable states.",
    intro: "Client work, products, reusable solutions and prototypes are presented for what they really are.",
    readMore: "Read the case study →",
    counts: (n) => `${n} ${n === 1 ? "project" : "projects"}`,
  },
};

function ProjectsIndexInner() {
  const { lang } = useLang();
  const t = ui[lang];
  const groups = ["featured", "solutions", "lab"];

  return (
    <main className="portfolio-page" style={{ background: colors.bg, color: colors.ink }}>
      <SiteHeader />
      <section className="portfolio-hero">
        <div className="portfolio-shell">
          <span className="portfolio-eyebrow">{t.tag}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <div className="portfolio-shell portfolio-groups">
        {groups.map((group) => {
          const projects = caseStudies.filter((project) => project.category === group);
          if (!projects.length) return null;
          return (
            <section className={`portfolio-group portfolio-group-${group}`} key={group}>
              <header>
                <h2>{categoryLabels[group][lang] || categoryLabels[group].it}</h2>
                <span>{t.counts(projects.length)}</span>
              </header>
              <div className="portfolio-grid">
                {projects.map((project) => <ProjectCard key={project.slug} project={project} lang={lang} readMore={t.readMore} variant={group === "featured" ? "full" : "compact"} />)}
              </div>
            </section>
          );
        })}
      </div>

      <SiteContactSection />
      <SiteFooter />

      <style>{`
        .portfolio-page{min-height:100vh;font-family:var(--font-dm),system-ui,sans-serif}.portfolio-shell{width:min(1180px,90vw);margin:0 auto}.portfolio-hero{padding:72px 0 36px}.portfolio-eyebrow{display:flex;align-items:center;gap:10px;color:${colors.tealText};font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.portfolio-eyebrow:before{content:"";width:28px;height:2px;background:currentColor}.portfolio-hero h1{font-size:clamp(42px,6vw,74px);line-height:1;letter-spacing:-.055em;margin:18px 0}.portfolio-hero p{max-width:680px;color:${colors.inkMuted};font-size:18px;line-height:1.65}.portfolio-groups{padding-bottom:76px}.portfolio-group{padding:28px 0 48px}.portfolio-group>header{display:flex;align-items:end;justify-content:space-between;border-bottom:1px solid ${colors.line};padding-bottom:16px;margin-bottom:20px}.portfolio-group>header h2{font-size:30px;letter-spacing:-.03em;margin:0}.portfolio-group>header span{color:${colors.inkMuted};font-size:13px}.portfolio-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        @media(max-width:767px){.portfolio-shell{width:94vw}.portfolio-hero{padding:30px 0 16px}.portfolio-hero h1{font-size:38px;margin:12px 0}.portfolio-hero p{font-size:14px;line-height:1.45;margin-bottom:0}.portfolio-group{padding:16px 0 28px}.portfolio-group>header{padding-bottom:9px;margin-bottom:10px}.portfolio-group>header h2{font-size:21px}.portfolio-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.portfolio-group-featured .portfolio-grid{grid-template-columns:1fr;gap:12px}.portfolio-groups{padding-bottom:34px}}
      `}</style>
    </main>
  );
}

export default function ProjectsIndexBody() {
  return <LangProvider><ProjectsIndexInner /></LangProvider>;
}
