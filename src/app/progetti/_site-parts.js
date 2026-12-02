"use client";

import { useEffect, useState, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { colors } from "./_data";
import { trackEvent } from "../analytics";
import ContactSection from "../_contact-section";

const LangContext = createContext({ lang: "it", setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState("it");
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

const nav = {
  it: {
    navLinks: ["Progetti", "Come lavoro", "Servizi"],
    ctaMini: "Mini Audit gratuito",
    contacts: "Contatti",
    talk: "Parliamoci.",
    talkSub: "Raccontami obiettivo, contesto e priorità.",
    form: {
      name: "Nome e Cognome",
      email: "Email",
      activity: "Tipo di attività",
      msg: "Scrivi qui il tuo messaggio",
      submit: "Invia richiesta",
      success: "Messaggio inviato! Ti rispondo entro 24 ore.",
      error: "Qualcosa è andato storto. Riprova o scrivimi su WhatsApp.",
    },
  },
  en: {
    navLinks: ["Projects", "How I work", "Services"],
    ctaMini: "Free Mini Audit",
    contacts: "Contact",
    talk: "Let's talk.",
    talkSub: "Tell me your goal, context and priorities.",
    form: {
      name: "Full name",
      email: "Email",
      activity: "Type of business",
      msg: "Write your message here",
      submit: "Send request",
      success: "Message sent! I'll reply within 24 hours.",
      error: "Something went wrong. Try again or write me on WhatsApp.",
    },
  },
};


export function SiteHeader() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [logoRotation, setLogoRotation] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = nav[lang];
  const miniAuditHref = pathname === "/progetti" ? "#mini-audit" : "/#mini-audit";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setLogoRotation(window.scrollY * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/progetti", label: t.navLinks[0] },
    { href: "/#come-lavoro", label: t.navLinks[1] },
    { href: "/#servizi", label: t.navLinks[2] },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        background: scrolled ? "rgba(17,30,48,.97)" : colors.navyDeep,
        transition: "all .3s ease",
      }}
    >
      <div style={{ width: "min(1200px, 89vw)", margin: "0 auto", height: 80, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ fontSize: 19, fontWeight: 700, color: "#fff", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10 }}>
          <img src="/opt/logo-72.png" alt="Logo David Cappelletto" width={34} height={34} style={{ height: 34, width: "auto", filter: "brightness(0) invert(1)", transform: `rotate(${logoRotation}deg)`, transition: "transform 0.05s linear" }} />
          <span>David Cappelletto</span>
        </Link>

        <div className="desktop-nav nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div className="nav-lang-desktop" style={{ border: "1px solid rgba(255,255,255,0.62)", borderRadius: 999, padding: 4, fontSize: 13 }}>
            <button style={{ border: "none", borderRadius: 999, padding: "6px 12px", background: lang === "it" ? "#fff" : "transparent", color: lang === "it" ? colors.ink : "#fff", cursor: "pointer" }} onClick={() => setLang("it")}>IT</button>
            <button style={{ border: "none", borderRadius: 999, padding: "6px 12px", background: lang === "en" ? "#fff" : "transparent", color: lang === "en" ? colors.ink : "#fff", cursor: "pointer" }} onClick={() => setLang("en")}>EN</button>
          </div>
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} style={{ color: "rgba(255,255,255,.95)", textDecoration: "none", fontSize: 14 }}>{item.label}</a>
          ))}
          <a href={miniAuditHref} style={{ background: colors.teal, color: "#fff", borderRadius: 999, textDecoration: "none", padding: "12px 20px", fontSize: 14, fontWeight: 700 }}>{t.ctaMini}</a>
        </div>

        <button
          className="mobile-toggle nav-hamburger"
          style={{ border: "none", background: "transparent", color: "#fff", fontSize: 28, cursor: "pointer", width: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center", padding: 0 }}
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={lang === "en" ? "Open menu" : "Apri menu"}
        >
          {mobileMenuOpen ? "×" : "☰"}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu-panel" style={{ borderTop: "1px solid rgba(255,255,255,.15)", background: "rgba(17,30,48,.97)", paddingBottom: 18 }}>
          <div style={{ width: "min(1200px, 89vw)", margin: "0 auto", display: "flex", flexDirection: "column", gap: 12, paddingTop: 14 }}>
            <div style={{ border: "1px solid rgba(255,255,255,0.62)", borderRadius: 999, padding: 4, fontSize: 13, width: "fit-content" }}>
              <button style={{ border: "none", borderRadius: 999, padding: "6px 12px", background: lang === "it" ? "#fff" : "transparent", color: lang === "it" ? colors.ink : "#fff", cursor: "pointer" }} onClick={() => setLang("it")}>IT</button>
              <button style={{ border: "none", borderRadius: 999, padding: "6px 12px", background: lang === "en" ? "#fff" : "transparent", color: lang === "en" ? colors.ink : "#fff", cursor: "pointer" }} onClick={() => setLang("en")}>EN</button>
            </div>
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} style={{ color: "rgba(255,255,255,.95)", textDecoration: "none", fontSize: 16 }}>{item.label}</a>
            ))}
            <a href={miniAuditHref} onClick={() => setMobileMenuOpen(false)} style={{ marginTop: 6, background: colors.teal, color: "#fff", borderRadius: 999, textDecoration: "none", padding: "12px 20px", fontSize: 14, fontWeight: 700, width: "fit-content" }}>{t.ctaMini}</a>
          </div>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 860px) {
          .nav-links-desktop {
            display: none !important;
          }
          .nav-hamburger {
            display: inline-flex !important;
          }
        }
        @media (min-width: 861px) {
          .nav-hamburger {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}

export function SiteFooter() {
  const { lang } = useLang();
  const t = nav[lang];
  return (
    <footer style={{ background: colors.navyDeep, color: "#fff", padding: "34px 0 16px" }}>
      <div className="footer-grid" style={{ width: "min(1200px, 89vw)", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <img src="/opt/logo-72.png" alt="Logo David Cappelletto" width={28} height={28} style={{ height: 28, width: "auto", filter: "brightness(0) invert(1)" }} />
          <span style={{ color: "#fff", fontWeight: 700 }}>David Cappelletto</span>
        </div>

        <div style={{ display: "inline-flex", flexWrap: "wrap", gap: 14, color: "rgba(255,255,255,0.62)", fontSize: 13 }}>
          <Link href="/progetti" style={{ color: "rgba(255,255,255,0.62)", textDecoration: "none" }}>{t.navLinks[0]}</Link>
          <Link href="/#come-lavoro" style={{ color: "rgba(255,255,255,0.62)", textDecoration: "none" }}>{t.navLinks[1]}</Link>
          <Link href="/#servizi" style={{ color: "rgba(255,255,255,0.62)", textDecoration: "none" }}>{t.navLinks[2]}</Link>
          <Link href="/#contatti" style={{ color: "rgba(255,255,255,0.62)", textDecoration: "none" }}>{t.contacts}</Link>
        </div>

        <div style={{ textAlign: "left" }}>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: 12 }}>{lang === "en" ? "Aviano (PN), Italy · Also working remotely" : "Aviano (PN) · Lavoro anche da remoto"}</p>
          <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.62)", fontSize: 12 }}>{lang === "en" ? "UX · Local SEO · AI Automations" : "UX · SEO Locale · Automazioni AI"}</p>
          <a href="/privacy" style={{ display: "inline-block", marginTop: 6, color: "rgba(255,255,255,0.62)", fontSize: 12 }}>Privacy Policy</a>
        </div>
      </div>

      <div style={{ width: "min(1200px, 89vw)", margin: "14px auto 0", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 12 }}>
        <p style={{ margin: 0, color: "rgba(255,255,255,0.62)", fontSize: 12 }}>© 2026 David Cappelletto</p>
      </div>

      <a
        href="https://wa.me/393481151160"
        onClick={() => trackEvent("click_whatsapp")}
        style={{ position: "fixed", right: 20, bottom: 20, zIndex: 40, width: 58, height: 58, borderRadius: 999, background: "#25D366", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: 28, boxShadow: "0 10px 20px rgba(0,0,0,.2)" }}
        aria-label={lang === "en" ? "Open WhatsApp" : "Apri WhatsApp"}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.845L.057 23.886a.5.5 0 0 0 .619.608l6.188-1.615A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.52-5.17-1.428l-.36-.214-3.733.974.999-3.648-.235-.374A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
      </a>
    </footer>
  );
}

const firstStepCopy = {
  it: {
    firstStep: "Primo Passo",
    miniTitle: "Inizia dal Mini Audit gratuito",
    miniText:
      "20 minuti, nessun impegno. Raccontami la tua situazione. Capisco il contesto e ti dico onestamente se e come posso aiutarti.",
    heroBtn1: "Scrivimi su WhatsApp",
    miniBtn2: "Oppure compila il form →",
  },
  en: {
    firstStep: "First Step",
    miniTitle: "Start with the Free Mini Audit",
    miniText:
      "20 minutes, no commitment. Tell me your situation. I'll understand the context and honestly tell you if and how I can help.",
    heroBtn1: "Message me on WhatsApp",
    miniBtn2: "Or fill in the form →",
  },
};

export function SiteFirstStepSection() {
  const { lang } = useLang();
  const t = firstStepCopy[lang];

  return (
    <section
      id="mini-audit"
      style={{
        backgroundImage: `linear-gradient(rgba(17,30,48,0.78), rgba(17,30,48,0.88)), url(/opt/header-case.webp)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
        textAlign: "center",
        padding: "56px 0 96px",
      }}
    >
      <div style={{ width: "min(1200px, 89vw)", margin: "0 auto" }}>
        <span style={{ display: "inline-block", background: "rgba(255,255,255,.14)", color: colors.tealLight, padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{t.firstStep}</span>
        <h2 style={{ margin: "20px 0 0", fontSize: 34, lineHeight: 1.15 }}>{t.miniTitle}</h2>
        <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          <a
            href="https://wa.me/393481151160"
            onClick={() => trackEvent("click_whatsapp")}
            className="cta-hover-lift"
            style={{ background: "#fff", color: colors.ink, borderRadius: 999, padding: "14px 26px", textDecoration: "none", fontWeight: 700 }}
          >
            {t.heroBtn1}
          </a>
          <a href="#contatti" className="cta-hover-lift" style={{ border: "1px solid rgba(255,255,255,.6)", color: "#fff", borderRadius: 999, padding: "14px 26px", textDecoration: "none", fontWeight: 700 }}>
            {t.miniBtn2}
          </a>
        </div>
        <p style={{ margin: "22px auto 0", maxWidth: 560, color: "rgba(255,255,255,.7)", fontSize: 14, lineHeight: 1.6 }}>
          {t.miniText}
        </p>
      </div>
    </section>
  );
}

export function SiteContactSection() {
  const { lang } = useLang();
  return <ContactSection lang={lang} />;
}

export function ImageWithFallback({ src, alt, style, width = 1200, height = 800 }) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      style={style}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  );
}
