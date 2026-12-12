"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "./analytics";
import CinematicHero from "./CinematicHero";
import ProjectCard from "./progetti/_project-card";
import ContactSection from "./_contact-section";
import { getCaseStudy } from "./progetti/_data";

// Progetti mostrati in home, nell'ordine. I dati stanno in progetti/_data.js.
const HOME_PROJECTS = ["azienda-hvac", "maybe-design", "tre-tasti", "forma-allenamento"];
const homeProjects = HOME_PROJECTS.map(getCaseStudy).filter(Boolean);

import "./cinematic-hero.css";


const copy = {
  it: {
    navLinks: ["Progetti", "Come lavoro", "Servizi"],
    ctaMini: "Mini Audit gratuito",
    heroBadge: "Sono David, consulente digitale ad Aviano (PN)",
    heroTitleA: "Il tuo sito non ti porta contatti?",
    heroTitleB: "Trovo il perché, poi lo sistemo",
    heroSubtitle:
      "Siti, SEO locale e automazioni con l'AI per professionisti e piccole imprese. Prima capisco cosa non va, poi faccio solo gli interventi che servono.",
    heroBtn1: "Scrivimi su WhatsApp",
    heroBtn2: "Come lavoro →",
    heroNote: "Primo confronto gratuito: 20 minuti, senza impegno.",
    heroWorkLabel: "Lavori recenti",
    approach: "Il mio approccio",
    quote:
      "Non parto dagli strumenti, parto da come lavori. Se la risposta onesta è \"per ora non serve niente\", te lo dico.",
    stat1Value: "20 min",
    stat1: "Mini Audit gratuito, senza impegno.",
    stat2: "Parli sempre con me, mai con un account manager.",
    problemTag: "Il problema",
    problemTitle: "Hai risposto a queste domande prima di investire nel tuo digitale?",
    problemText:
      "Capita spesso: il sito c'è, gli annunci girano, i social sono attivi, eppure i clienti giusti non arrivano. Di solito dipende da come è costruita la tua presenza online. Io parto da lì: chi vuoi raggiungere, con quali obiettivi e con quali risorse.",
    accordion: [
      {
        q: "Chi vuoi raggiungere, esattamente? E dove lo trovi online?",
        a: "Se non è chiaro a chi ti rivolgi, cosa gli serve e dove cerca, finisci per parlare a tutti senza convincere nessuno. Prima definiamo il tuo cliente tipo, poi adatto contenuti, tono e canali ai posti dove quella persona cerca.",
      },
      {
        q: "Cosa convince una persona a scegliere te invece di un altro?",
        a: "Si sceglie chi si capisce e di cui ci si fida. Per questo lavoro su cosa ti distingue, su quali prove puoi mostrare e sull'ordine in cui il cliente le trova.",
      },
      {
        q: "Il tuo sito risponde alle domande giuste, nel momento giusto?",
        a: "Chi arriva sul tuo sito ha delle domande: quanto costa, come funziona, perché proprio tu. Organizzo pagine e pulsanti in modo che trovi le risposte nell'ordine giusto e arrivi al contatto senza fatica.",
      },
      {
        q: "Sai cosa funziona nel tuo digitale, o vai a intuito?",
        a: "Se non sai da dove arrivano i contatti, ogni decisione è un tentativo. Imposto un tracciamento semplice, con i soli dati che servono, per capire cosa tenere e cosa tagliare.",
      },
    ],
    workTag: "Come lavoro",
    workTitle: "Prima capisco il problema. Poi scegli tu come risolverlo.",
    workIntro: "La diagnosi è uguale per tutti. Dopo, decidi tu quanto vuoi fare da solo.",
    workDiagnosis: {
      step: "01 · Diagnosi",
      title: "Capisco dove si inceppa",
      text: "Guardo come lavori, chi sono i tuoi clienti e dove si perdono tempo o contatti. Ne esce una lista di priorità: cosa fare, in che ordine e cosa invece non serve.",
    },
    workForkLabel: "02 · Poi scegli la strada",
    workForWho: "Per chi",
    workPaths: [
      { iconSrc: "/icon-lo-faccio-io.svg", title: "Lo faccio io", text: "Progetto, costruisco e metto online. Ricevi il risultato pronto.", forWho: "Non ha tempo e vuole il risultato." },
      { iconSrc: "/icon-insieme.svg", title: "Lo facciamo insieme", text: "Lo costruisco io e ti insegno a gestirlo: contenuti, dati, automazioni.", forWho: "Vuole il risultato subito e poi gestirlo da solo." },
      { iconSrc: "/icon-affiancamento.svg", title: "Ti insegno", text: "Ti affianco mentre lo costruisci tu, con gli strumenti AI che uso io.", forWho: "Vuole diventare autonomo." },
    ],
    workCta: "Parliamo del tuo progetto →",
    casesTag: "Progetti",
    casesTitle: "Quattro progetti diversi, un solo metodo.",
    casesReadMore: "Leggi il progetto →",
    casesAllBtn: "Tutti i progetti →",
    aboutTag: "Chi sono",
    aboutTitle: "David Cappelletto",
    aboutSubtitle: "Consulente digitale · Aviano (PN)",
    aboutText:
      "Prima di toccare qualsiasi strumento faccio domande, tante. Voglio capire come lavori ogni giorno, con le persone e gli strumenti che hai. Solo dopo propongo cosa fare, e a volte la risposta è \"per ora niente\".\n\nLavoro con pochi clienti alla volta e parli sempre con me.",
    aboutPoints: [
      { title: "Prima il problema", text: "poi lo strumento" },
      { title: "Domande precise", text: "risposte utili" },
      { title: "Attenzione al dettaglio", text: "anche dove non si vede" },
      { title: "Dentro i tuoi vincoli", text: "budget, tempo, strumenti che hai già" },
    ],
    servicesTag: "Cosa puoi chiedermi",
    servicesTitle: "Le mie competenze",
    localWebsiteLink: "Siti web e restyling ad Aviano e Pordenone",
    serviceAccordions: [
      {
        iconSrc: "/icon-audit.svg",
        title: "Audit e diagnosi",
        description:
          "Analizzo quello che hai, ti dico cosa non funziona e perché, e da dove conviene partire. Alla fine ricevi un documento con le priorità messe in ordine.",
      },
      {
        iconSrc: "/icon-siti.svg",
        title: "Progettazione di siti",
        description:
          "Prima la struttura e i contenuti, poi la grafica, infine il codice. Così il sito nasce per far capire cosa offri e per farti contattare.",
      },
      {
        iconSrc: "/icon-seo.svg",
        title: "SEO locale",
        description:
          "Farti trovare da chi cerca quello che fai nella tua zona, senza pagare pubblicità: con scheda Google, pagine e contenuti fatti bene.",
      },
      {
        iconSrc: "/icon-ai.svg",
        title: "Automazioni con l'AI",
        description:
          "Tolgo i lavori ripetitivi, come preventivi, solleciti e report, con n8n e l'AI, costruendo tutto sul modo in cui lavori tu.",
      },
      {
        iconSrc: "/icon-strategia.svg",
        title: "Strategia digitale",
        description:
          "Ti aiuto a decidere se conviene investire adesso o aspettare, e su cosa, partendo dai numeri della tua attività.",
      },
      {
        iconSrc: "/icon-affiancamento.svg",
        title: "Affiancamento",
        description:
          "Ti insegno a gestire da solo quello che ho costruito (sito, statistiche, automazioni), così per cambiare un titolo o aggiungere una pagina non devi chiamarmi.",
      },
    ],
    priceTag: "Investimento",
    priceTitle: "Ogni lavoro parte da un'analisi.",
    priceText: "Prima il Mini Audit gratuito: capisco il problema e ti dico se e come posso aiutarti. Poi un preventivo su misura, basato su quello che serve davvero.",
    priceFrom: "Interventi da",
    priceValue: "€250",
    priceItems: ["Mini Audit gratuito di 20 minuti", "Preventivo chiaro prima di iniziare", "Parli sempre con me"],
    priceBtn: "Prenota il Mini Audit →",
    firstStep: "Primo passo",
    auditSteps: [
      { title: "Mini Audit gratuito", text: "20 minuti, senza impegno. Capisco il problema e ti dico se e come posso aiutarti." },
      { title: "Preventivo chiaro", text: "Su misura, con solo quello che serve. Lo vedi prima di iniziare." },
      { title: "Interventi da €250", text: "Scegli tu la strada: lo faccio io, lo facciamo insieme o ti insegno." },
    ],
    miniTitle: "Inizia dal Mini Audit gratuito",
    miniText:
      "Venti minuti, senza impegno: mi racconti la tua situazione e ti dico se e come posso aiutarti.",
    miniBtn2: "Oppure compila il form →",
    contacts: "Contatti",
    talk: "Parliamoci.",
    talkSub: "Raccontami obiettivo, contesto e priorità.",
    contactPromises: ["Primo confronto gratuito, 20 minuti", "Rispondo entro 24 ore", "Parli sempre con me"],
    contactWaNote: "La via più rapida",
    contactFormTitle: "Raccontami cosa ti serve",
    contactActivityHint: "Es. studio dentistico, ristorante, palestra",
    contactMsgHint: "Cosa vorresti migliorare? Anche due righe vanno bene.",
    contactPrivacy: "Uso i tuoi dati solo per risponderti.",
    form: {
      name: "Nome e cognome",
      email: "Email",
      activity: "Tipo di attività",
      budget: "Budget indicativo",
      budgetOptions: ["Fino a €500", "€500-1.500", "Oltre €1.500", "Non lo so ancora"],
      msg: "Messaggio",
      submit: "Invia richiesta",
      success: "Messaggio inviato! Ti rispondo entro 24 ore.",
      error: "Qualcosa è andato storto. Riprova o scrivimi su WhatsApp.",
    },
    footerRight:
      "Aviano (PN) · Lavoro anche da remoto / UX · SEO locale · Automazioni con l'AI / Privacy Policy",
    cookie:
      "Questo sito utilizza cookie tecnici per migliorare l'esperienza di navigazione.",
    accept: "Accetta",
    reject: "Rifiuta",
  },
  en: {
    navLinks: ["Projects", "How I work", "Services"],
    ctaMini: "Free Mini Audit",
    heroBadge: "I'm David, digital consultant in Aviano, Italy",
    heroTitleA: "Your website isn't bringing in leads?",
    heroTitleB: "I find out why, then I fix it",
    heroSubtitle:
      "Websites, local SEO and AI automation for professionals and small businesses. Diagnosis first, then only the work you actually need.",
    heroBtn1: "Message me on WhatsApp",
    heroBtn2: "How I work →",
    heroNote: "First call is free: 20 minutes, no commitment.",
    heroWorkLabel: "Recent work",
    approach: "My approach",
    quote:
      "I don't start from tools, I start from how you work. If the honest answer is \"nothing for now\", I'll tell you.",
    stat1Value: "20 min",
    stat1: "Free Mini Audit, no commitment.",
    stat2: "You always talk to me, never an account manager.",
    problemTag: "The Problem",
    problemTitle: "Have you answered these questions before investing in your digital presence?",
    problemText:
      "Very often, the right clients are not coming in even with an active website, ads or social channels. The point is not how much you invested, but where and how your presence is built. I start there: context, goals, resources, and who you actually need to reach.",
    accordion: [
      {
        q: "Who are you really trying to reach? And where are they online?",
        a: "If you do not define audience, need and channel precisely, you end up speaking to everyone and convincing no one. First I clarify who you need to reach, then align content, tone and digital presence where those people actually search.",
      },
      {
        q: "What makes a person choose you instead of someone else?",
        a: "People do not choose the prettiest website, they choose the professional they understand and trust. I work on value proposition, proof, and decision flow: what they should read, in which order, and with which level of clarity.",
      },
      {
        q: "Does your website answer the right questions at the right time?",
        a: "An effective website guides people from doubt to contact request. I structure architecture, pages and calls to action so each stage has a useful answer, with less friction and no unnecessary steps.",
      },
      {
        q: "Do you really know what's working in your digital presence, or are you guessing?",
        a: "Without clear data on what actually generates real contacts, every decision is a bet. I set up essential tracking, no useless dashboards, so you know what to keep doing and what to cut.",
      },
    ],
    workTag: "How I work",
    workTitle: "First I understand the problem. Then you choose how to solve it.",
    workIntro: "The diagnosis is the same for everyone. After that, you decide how much you want to do yourself.",
    workDiagnosis: {
      step: "01 · Diagnosis",
      title: "I find where things get stuck",
      text: "I look at how you work, who your clients are and where time or leads get lost. The result is a list of priorities: what to do, in what order and what you don't need.",
    },
    workForkLabel: "02 · Then pick your path",
    workForWho: "For",
    workPaths: [
      { iconSrc: "/icon-lo-faccio-io.svg", title: "I build it", text: "I design, build and launch it. You get the finished result.", forWho: "Those with no time who want the result." },
      { iconSrc: "/icon-insieme.svg", title: "We do it together", text: "I build it and teach you to run it: content, data, automations.", forWho: "Those who want the result now and to run it themselves later." },
      { iconSrc: "/icon-affiancamento.svg", title: "I teach you", text: "I coach you while you build it yourself, with the AI tools I use.", forWho: "Those who want to become independent." },
    ],
    workCta: "Let's talk about your project →",
    casesTag: "Projects",
    casesTitle: "Four projects. Different problems, same method.",
    casesReadMore: "Read the case study →",
    casesAllBtn: "All case studies →",
    aboutTag: "About",
    aboutTitle: "David Cappelletto",
    aboutSubtitle: "Digital consultant · Aviano (PN), Italy",
    aboutText:
      "Before touching any tool I ask questions, a lot of them. I want to understand how you really work, not how you should work in theory. Only then do I suggest what to do, and sometimes the answer is \"nothing for now\".\n\nI work with a few clients at a time and you always talk to me.",
    aboutPoints: [
      { title: "Problem first", text: "then the tool" },
      { title: "Precise questions", text: "useful answers" },
      { title: "Attention to detail", text: "even where it doesn't show" },
      { title: "Within your limits", text: "budget, time, tools you already have" },
    ],
    servicesTag: "What You Can Ask For",
    servicesTitle: "The skills I bring. Applied where they matter.",
    localWebsiteLink: "Web design around Aviano and Pordenone (in Italian)",
    serviceAccordions: [
      {
        iconSrc: "/icon-audit.svg",
        title: "Audit & Diagnosis",
        description:
          "I analyze what you already have and explain what is not working, why, and what makes the most sense to do first. Outcome: a document with clear priorities, not just an opinion.",
      },
      {
        iconSrc: "/icon-siti.svg",
        title: "Website Design",
        description:
          "Structure, UX, content, conversions: in this order, not the other way around. Architecture comes before design, design before code.",
      },
      {
        iconSrc: "/icon-seo.svg",
        title: "Local SEO",
        description:
          "Get found by people already near you who are searching for what you do. Zero ad budget, just structure done right.",
      },
      {
        iconSrc: "/icon-ai.svg",
        title: "AI Automations",
        description:
          "I remove repetitive manual processes (quotes, follow-ups, reporting) with n8n and AI applied to your actual case, not a generic tutorial case.",
      },
      {
        iconSrc: "/icon-strategia.svg",
        title: "Digital Strategy",
        description:
          "I won't sell you a 90-day plan made of slides. I'll tell you, with real numbers, whether it's worth investing now or waiting, and on exactly what.",
      },
      {
        iconSrc: "/icon-affiancamento.svg",
        title: "Consulting Support",
        description:
          "I teach you to run what I built for you on your own (CMS, tracking, automations), so you don't call me back to change a heading or add a page.",
      },
    ],
    priceTag: "Investment",
    priceTitle: "Every project starts with an analysis.",
    priceText: "First the free Mini Audit: I understand the problem and tell you whether and how I can help. Then a tailored quote, based on what you actually need.",
    priceFrom: "Projects from",
    priceValue: "€250",
    priceItems: ["Free 20-minute Mini Audit", "Clear quote before we start", "You always talk to me"],
    priceBtn: "Book the Mini Audit →",
    firstStep: "First step",
    auditSteps: [
      { title: "Free Mini Audit", text: "20 minutes, no commitment. I understand the problem and tell you whether and how I can help." },
      { title: "Clear quote", text: "Tailored to what you actually need. You see it before we start." },
      { title: "Projects from €250", text: "You choose the path: I build it, we do it together or I teach you." },
    ],
    miniTitle: "Start with the free Mini Audit",
    miniText:
      "20 minutes. No commitment. Tell me your situation: I understand the context and honestly tell you if and how I can help.",
    miniBtn2: "Or fill in the form →",
    contacts: "Contacts",
    talk: "Let's talk.",
    talkSub: "Tell me your objective, context and priorities.",
    contactPromises: ["First call is free, 20 minutes", "I reply within 24 hours", "You always talk to me"],
    contactWaNote: "The fastest way",
    contactFormTitle: "Tell me what you need",
    contactActivityHint: "E.g. dental practice, restaurant, gym",
    contactMsgHint: "What would you like to improve? Two lines are enough.",
    contactPrivacy: "I only use your data to reply to you.",
    form: {
      name: "Full name",
      email: "Email",
      activity: "Type of business",
      budget: "Indicative budget",
      budgetOptions: ["Up to €500", "€500-1,500", "Over €1,500", "Not sure yet"],
      msg: "Message",
      submit: "Send request",
      success: "Message sent! I'll get back to you within 24 hours.",
      error: "Something went wrong. Try again or message me on WhatsApp.",
    },
    footerRight:
      "Aviano (PN), Italy · Also working remotely / UX · Local SEO · AI Automations / Privacy Policy",
    cookie: "This website uses technical cookies to improve browsing experience.",
    accept: "Accept",
    reject: "Reject",
  },
};

const colors = {
  navy: "#1C2E4A",
  navyDeep: "#111E30",
  teal: "#2BA89A",
  tealLight: "#3DBFB2",
  tealText: "#1E7E73",
  bg: "#F4F7FA",
  ink: "#111E30",
  inkMuted: "#4A5F78",
  line: "#D0DDE8",
};

export default function Home() {
  const [lang, setLang] = useState("it");
  const [scrolled, setScrolled] = useState(false);
  const [logoRotation, setLogoRotation] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(0);
  const [openServiceAccordion, setOpenServiceAccordion] = useState(0);
  const [hoveredContact, setHoveredContact] = useState(null);

  const t = copy[lang];

  // Come lavoro e Chi sono: animazione d'ingresso quando entrano nello schermo
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = [
      ["come-lavoro", ".work-diagnosis", "work"],
      ["chi-sono", ".about-card", "about"],
    ];
    const observers = targets.map(([id, selector, prefix]) => {
      const section = document.getElementById(id);
      if (!section) return null;
      section.classList.add(`${prefix}-anim`);
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            section.classList.add(`${prefix}-in`);
            observer.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      observer.observe(section.querySelector(selector) || section);
      return observer;
    });
    return () => observers.forEach((observer) => observer && observer.disconnect());
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setLogoRotation(window.scrollY * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
      [25, 50, 75, 90].forEach((threshold) => {
        if (scrollPercent >= threshold && !window[`scrollTracked${threshold}`]) {
          window[`scrollTracked${threshold}`] = true;
          trackEvent(`scroll_depth_${threshold}`);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/progetti", label: t.navLinks[0] },
    { href: "#come-lavoro", label: t.navLinks[1] },
    { href: "#servizi", label: t.navLinks[2] },
  ];

  return (
    <main
      style={{
        background: colors.bg,
        color: colors.ink,
        fontFamily: "var(--font-dm), system-ui, sans-serif",
      }}
    >
      <nav
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 50,
          width: "100%",
          background: scrolled ? "rgba(17,30,48,.97)" : "transparent",
          transition: "all .3s ease",
        }}
      >
        <div
          style={{
            width: "min(1200px, 89vw)",
            margin: "0 auto",
            height: "80px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#top"
            style={{
              fontSize: 19,
              fontWeight: 700,
              color: "#fff",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <img src="/opt/logo-72.png" alt="Logo David Cappelletto" width={34} height={34} style={{ height: 34, width: "auto", filter: "brightness(0) invert(1)", transform: `rotate(${logoRotation}deg)`, transition: "transform 0.05s linear" }} />
            <span>David Cappelletto</span>
          </a>

          <div className="desktop-nav nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <div className="nav-lang-desktop" style={{ border: "1px solid rgba(255,255,255,0.62)", borderRadius: 999, padding: 4, fontSize: 13 }}>
                <button
                  style={{
                    border: "none",
                    borderRadius: 999,
                    padding: "6px 12px",
                    background: lang === "it" ? "#fff" : "transparent",
                    color: lang === "it" ? colors.ink : "#fff",
                    cursor: "pointer",
                  }}
                  onClick={() => setLang("it")}
                >
                  IT
                </button>
                <button
                  style={{
                    border: "none",
                    borderRadius: 999,
                    padding: "6px 12px",
                    background: lang === "en" ? "#fff" : "transparent",
                    color: lang === "en" ? colors.ink : "#fff",
                    cursor: "pointer",
                  }}
                  onClick={() => setLang("en")}
                >
                  EN
                </button>
              </div>
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  style={{ color: "rgba(255,255,255,.95)", textDecoration: "none", fontSize: 14 }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#mini-audit"
                className="cta-hover-lift"
                style={{
                  background: colors.tealText,
                  color: "#fff",
                  borderRadius: 999,
                  textDecoration: "none",
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {t.ctaMini}
              </a>
            </div>

          <button
            className="mobile-toggle nav-hamburger"
            style={{
              border: "none",
              background: "transparent",
              color: "#fff",
              fontSize: 28,
              cursor: "pointer",
              width: 40,
              height: 40,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Apri menu"
          >
            {mobileMenuOpen ? "×" : "☰"}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-menu-panel" style={{ borderTop: "1px solid rgba(255,255,255,.15)", background: "rgba(17,30,48,.97)", paddingBottom: 18 }}>
            <div style={{ width: "min(1200px, 89vw)", margin: "0 auto", display: "flex", flexDirection: "column", gap: 12, paddingTop: 14 }}>
              <div style={{ border: "1px solid rgba(255,255,255,0.62)", borderRadius: 999, padding: 4, fontSize: 13, width: "fit-content" }}>
                <button
                  style={{
                    border: "none",
                    borderRadius: 999,
                    padding: "6px 12px",
                    background: lang === "it" ? "#fff" : "transparent",
                    color: lang === "it" ? colors.ink : "#fff",
                    cursor: "pointer",
                  }}
                  onClick={() => setLang("it")}
                >
                  IT
                </button>
                <button
                  style={{
                    border: "none",
                    borderRadius: 999,
                    padding: "6px 12px",
                    background: lang === "en" ? "#fff" : "transparent",
                    color: lang === "en" ? colors.ink : "#fff",
                    cursor: "pointer",
                  }}
                  onClick={() => setLang("en")}
                >
                  EN
                </button>
              </div>
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ color: "rgba(255,255,255,.95)", textDecoration: "none", fontSize: 16 }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#mini-audit"
                onClick={() => setMobileMenuOpen(false)}
                className="cta-hover-lift"
                style={{
                  marginTop: 6,
                  background: colors.tealText,
                  color: "#fff",
                  borderRadius: 999,
                  textDecoration: "none",
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                  width: "fit-content",
                }}
              >
                {t.ctaMini}
              </a>
            </div>
          </div>
        )}
      </nav>

      <CinematicHero
        t={t}
        lang={lang}
        work={homeProjects.slice(0, 3).map((project) => ({ slug: project.slug, title: (project[lang] || project.it).shortTitle }))}
        onWhatsAppClick={() => {
          trackEvent("click_whatsapp");
          trackEvent("click_audit_gratuito");
          window.open("https://wa.me/393481151160", "_blank", "noopener,noreferrer");
        }}
      />

      <section className="problem-section" style={{ color: colors.ink, padding: "96px 0" }}>
        <div className="problem-grid" style={{ width: "min(1200px, 89vw)", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: 36 }}>
          <div>
            <span style={{ display: "inline-block", background: "#fff", color: colors.tealText, padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", boxShadow: "0 2px 8px rgba(20,37,60,.06)" }}>{t.problemTag}</span>
            <h2 className="section-title" style={{ margin: "20px 0 0", fontSize: 34, lineHeight: 1.1 }}>{t.problemTitle}</h2>
            <p style={{ marginTop: 24, lineHeight: 1.65, color: colors.inkMuted }}>
              {t.problemText}
            </p>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {t.accordion.map((item, idx) => {
              const isOpen = openAccordion === idx;
              return (
                <div key={item.q} className={`problem-item${isOpen ? " is-open" : ""}`}>
                  <button
                    style={{
                      width: "100%",
                      border: "none",
                      borderLeft: `4px solid ${colors.teal}`,
                      background: "transparent",
                      textAlign: "left",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px 20px",
                      color: colors.ink,
                      cursor: "pointer",
                    }}
                    onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                  >
                    <span style={{ fontWeight: 700 }}>{item.q}</span>
                    <span style={{ fontSize: 28, color: colors.tealText, transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform .25s ease" }}>+</span>
                  </button>
                  <div style={{ display: isOpen ? "block" : "none" }}>
                    <p style={{ margin: 0, padding: "0 20px 20px 24px", fontSize: 14, lineHeight: 1.6, color: colors.inkMuted }}>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="casi-reali" style={{ background: colors.bg, padding: "96px 0" }}>
        <div style={{ width: "min(1200px, 89vw)", margin: "0 auto" }}>
          <span style={{ display: "inline-block", background: "#fff", color: colors.inkMuted, padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{t.casesTag}</span>
          <h2 className="section-title" style={{ margin: "20px 0 0", fontSize: 34, lineHeight: 1.15 }}>{t.casesTitle}</h2>
          <div className="cases-grid" style={{ marginTop: 40, display: "grid", gap: 20, gridTemplateColumns: "1fr" }}>
            {homeProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} lang={lang} readMore={t.casesReadMore} />
            ))}
          </div>
          <div style={{ marginTop: 32, textAlign: "center" }}>
            <a
              href="/progetti"
              className="cta-hover-lift"
              style={{
                display: "inline-block",
                background: colors.navy,
                color: "#fff",
                padding: "12px 24px",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              {t.casesAllBtn}
            </a>
          </div>
        </div>
      </section>

      <section id="come-lavoro" className="work-section" style={{ background: "#fff", padding: "96px 0" }}>
        <div style={{ width: "min(1200px, 89vw)", margin: "0 auto" }}>
          <div className="work-head">
            <span style={{ display: "inline-block", background: colors.bg, color: colors.inkMuted, padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{t.workTag}</span>
            <h2 className="section-title" style={{ margin: "20px 0 0", fontSize: 34, lineHeight: 1.15 }}>{t.workTitle}</h2>
            <p className="work-intro">{t.workIntro}</p>
          </div>

          <div className="work-diagnosis">
            <img className="work-diagnosis-icon" src="/icon-audit.svg" width="52" height="52" alt="" aria-hidden="true" />
            <p className="work-step">{t.workDiagnosis.step}</p>
            <h3>{t.workDiagnosis.title}</h3>
            <p>{t.workDiagnosis.text}</p>
          </div>

          <div className="work-fork" aria-hidden="true" />
          <p className="work-step work-fork-label">{t.workForkLabel}</p>

          <div className="work-paths">
            {t.workPaths.map((path) => (
              <article key={path.title} className="work-path">
                <span className="work-path-badge" aria-hidden="true">
                  <img className="work-path-icon" src={path.iconSrc} width="48" height="48" alt="" />
                </span>
                <h3>{path.title}</h3>
                <p>{path.text}</p>
                <p className="work-path-for"><strong>{t.workForWho}</strong>{path.forWho}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: "center" }}>
            <a
              href="#contatti"
              className="cta-hover-lift"
              style={{
                display: "inline-block",
                background: colors.navy,
                color: "#fff",
                padding: "14px 28px",
                borderRadius: 999,
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              {t.workCta}
            </a>
          </div>
        </div>
      </section>

      <section id="chi-sono" className="about-section">
        <div className="about-shell">
          <figure className="about-photo">
            <img src="/opt/chi-sono-david-900.webp" srcSet="/opt/chi-sono-david-560.webp 560w, /opt/chi-sono-david-900.webp 900w" sizes="(max-width: 767px) 92vw, 460px" alt="David Cappelletto alla sua scrivania" width="900" height="985" loading="lazy" />
          </figure>
          <div className="about-card">
            <span className="about-tag">{t.aboutTag}</span>
            <h2 className="section-title" style={{ margin: "14px 0 0", fontSize: 30, lineHeight: 1.2 }}>{t.aboutTitle}</h2>
            <p className="about-sub">{t.aboutSubtitle}</p>
            <p className="about-text">{t.aboutText}</p>
            <ul className="about-points">
              {t.aboutPoints.map((point) => (
                <li key={point.title}><strong>{point.title}</strong><span>{point.text}</span></li>
              ))}
            </ul>
            <div className="about-actions">
              <a href="https://www.linkedin.com/in/david-cappelletto-703832306/" target="_blank" rel="noopener noreferrer" className="about-link">LinkedIn →</a>
            </div>
          </div>
        </div>
      </section>

      <section id="servizi" className="services-section" style={{ background: "#fff", padding: "96px 0" }}>
        <div style={{ width: "min(1200px, 89vw)", margin: "0 auto" }}>
          <span style={{ display: "inline-block", background: colors.bg, color: colors.inkMuted, padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{t.servicesTag}</span>
          <h2 className="section-title" style={{ margin: "20px 0 0", fontSize: 34, lineHeight: 1.15 }}>{t.servicesTitle}</h2>

          <div className="services-cards-grid" style={{ marginTop: 40, display: "grid", gap: 12, gridTemplateColumns: "1fr" }}>
            {t.serviceAccordions.map((item, idx) => {
              const isOpen = openServiceAccordion === idx;
              return (
                <div key={item.title} style={{ overflow: "hidden", borderRadius: 12, border: `1px solid ${isOpen ? colors.navy : colors.line}`, background: isOpen ? colors.navy : colors.bg, transition: "background .2s ease, border-color .2s ease" }}>
                  <button
                    style={{
                      width: "100%",
                      border: "none",
                      borderLeft: `4px solid ${colors.teal}`,
                      background: "transparent",
                      textAlign: "left",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px 20px",
                      color: isOpen ? "#fff" : colors.ink,
                      cursor: "pointer",
                    }}
                    onClick={() => setOpenServiceAccordion(isOpen ? -1 : idx)}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
                      <span style={{ position: "relative", display: "inline-block", width: 40, height: 40, flexShrink: 0 }}>
                        <img src={item.iconSrc} width="40" height="40" alt={item.title} style={{ display: "block", opacity: isOpen ? 0 : 1, transition: "opacity .25s ease" }} />
                        <img src={item.iconSrc.replace(".svg", "-light.svg")} width="40" height="40" alt="" aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: isOpen ? 1 : 0, transition: "opacity .25s ease" }} />
                      </span>
                      <span style={{ fontWeight: 700 }}>{item.title}</span>
                    </span>
                    <span style={{ fontSize: 28, color: colors.tealText, transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform .25s ease" }}>+</span>
                  </button>
                  <div style={{ display: isOpen ? "block" : "none" }}>
                    <p style={{ margin: 0, padding: "0 20px 20px", fontSize: 14, lineHeight: 1.6, color: isOpen ? "rgba(255,255,255,.85)" : colors.inkMuted }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p style={{ margin: "22px 0 0" }}>
            <a href="/siti-web-aviano-pordenone" style={{ color: colors.tealText, fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>
              {t.localWebsiteLink}
            </a>
          </p>

        </div>
      </section>

      <section id="mini-audit" className="audit-section">
        <div className="audit-shell">
          <div className="audit-copy">
            <span className="audit-tag">{t.firstStep}</span>
            <h2 className="section-title">{t.miniTitle}</h2>
            <p className="audit-text">{t.miniText}</p>
            <div className="audit-actions">
              <a href="https://wa.me/393481151160" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("click_whatsapp")} className="cta-hover-lift audit-btn-main">{t.heroBtn1}</a>
              <a href="#contatti" className="cta-hover-lift audit-btn-alt">{t.miniBtn2}</a>
            </div>
          </div>
          <ol className="audit-steps">
            {t.auditSteps.map((step, idx) => (
              <li key={step.title} className={idx === t.auditSteps.length - 1 ? "audit-step-price" : undefined}>
                <span className="audit-step-n">{idx + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactSection lang={lang} />

      <footer style={{ background: colors.navyDeep, color: "#fff", padding: "34px 0 16px" }}>
        <div
          className="footer-grid"
          style={{
            width: "min(1200px, 89vw)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 20,
            alignItems: "flex-start",
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <img src="/opt/logo-72.png" alt="Logo David Cappelletto" width={28} height={28} style={{ height: 28, width: "auto", filter: "brightness(0) invert(1)" }} />
            <span style={{ color: "#fff", fontWeight: 700 }}>David Cappelletto</span>
          </div>

          <div
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              gap: 14,
              justifyContent: "center",
              color: "rgba(255,255,255,0.55)",
              fontSize: 13,
            }}
          >
            <a href="/progetti" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>{t.navLinks[0]}</a>
            <a href="#chi-sono" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>{t.aboutTag}</a>
            <a href="#come-lavoro" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>{t.navLinks[1]}</a>
            <a href="#servizi" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>{t.navLinks[2]}</a>
            <a href="#contatti" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>{t.contacts}</a>
          </div>

          <div className="footer-right" style={{ justifySelf: "start", textAlign: "left" }}>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: 12 }}>
              {lang === "en" ? "Aviano (PN), Italy · Also working remotely" : "Aviano (PN) · Lavoro anche da remoto"}
            </p>
            <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.62)", fontSize: 12 }}>
              {lang === "en" ? "UX · Local SEO · AI Automations" : "UX · SEO locale · Automazioni con l'AI"}
            </p>
            <a
              href="/privacy"
              style={{ display: "inline-block", marginTop: 6, color: "rgba(255,255,255,0.62)", fontSize: 12 }}
            >
              Privacy Policy
            </a>
          </div>
        </div>

        <div style={{ width: "min(1200px, 89vw)", margin: "14px auto 0", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: 12 }}>
            © 2026 David Cappelletto
          </p>
        </div>
      </footer>

      <a
        href="https://wa.me/393481151160"
        onClick={() => trackEvent("click_whatsapp")}
        className="cta-hover-lift"
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          zIndex: 40,
          width: 58,
          height: 58,
          borderRadius: 999,
          background: "#25D366",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
          fontSize: 28,
          boxShadow: "0 10px 20px rgba(0,0,0,.2)",
        }}
        aria-label="Apri WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.845L.057 23.886a.5.5 0 0 0 .619.608l6.188-1.615A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.52-5.17-1.428l-.36-.214-3.733.974.999-3.648-.235-.374A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
      </a>

      <style>{`
        .cta-hover-lift {
          display: inline-block;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .cta-hover-lift:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(17, 30, 48, 0.18);
        }
        @media (max-width: 767px) {
          #casi-reali {
            padding: 34px 0 !important;
          }
          .services-section {
            padding: 48px 0 !important;
          }
          .problem-section {
            padding: 40px 0 48px !important;
          }
          #casi-reali .section-title {
            margin-top: 10px !important;
            font-size: 25px !important;
          }
          .cases-grid {
            gap: 12px !important;
            margin-top: 16px !important;
          }
        }

        html {
          scroll-behavior: smooth;
        }
        .desktop-nav {
          display: none;
        }
        .mobile-toggle {
          display: block;
        }
        .mobile-menu-panel {
          display: block;
        }
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(43, 168, 154, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(43, 168, 154, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(43, 168, 154, 0);
          }
        }
        @media (min-width: 768px) {
          .hero-quote {
            font-size: 28px !important;
          }
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
          .mobile-menu-panel {
            display: none !important;
          }
          .problem-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .steps-grid {
            grid-template-columns: 1fr 1fr 1fr !important;
          }
          .price-card {
            grid-template-columns: 1fr auto !important;
            gap: 48px !important;
            padding: 40px 48px !important;
          }
          .price-card-side {
            text-align: right;
          }
          .hero-title-b {
            display: block;
          }
          .cases-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            max-width: 1200px !important;
            margin-left: auto !important;
            margin-right: auto !important;
          }
          .about-grid {
            grid-template-columns: 280px 1fr !important;
          }
          .about-photo-wrap {
            justify-content: flex-start !important;
          }
          .services-cards-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .footer-grid {
            grid-template-columns: 1fr auto 1fr !important;
            align-items: center !important;
          }
          .section-title {
            font-size: 46px !important;
          }
          .footer-right {
            justify-self: end !important;
            text-align: right !important;
          }
        }
        @media (min-width: 1100px) {
          .cases-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
          }
        }
        @media (min-width: 1024px) {
          .services-cards-grid {
            grid-template-columns: 1fr 1fr 1fr !important;
          }
          .about-grid {
            grid-template-columns: 280px 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
