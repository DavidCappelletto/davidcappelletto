"use client";

import { useState } from "react";
import { trackEvent } from "./analytics";

// Sezione contatti unica: la usano la home e tutte le pagine /progetti.
const WEB3FORMS_ACCESS_KEY = "a13ea1d8-0f49-4205-82d6-c1edfb444186";

const copy = {
  it: {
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
  },
  en: {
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
  },
};

export default function ContactSection({ lang = "it" }) {
  const t = copy[lang] || copy.it;
  const [formState, setFormState] = useState({ succeeded: false, submitting: false, error: false });

  const handleTrackedFormSubmit = async (event) => {
    event.preventDefault();
    setFormState({ succeeded: false, submitting: true, error: false });

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "Nuova richiesta da davidcappelletto.it");
    formData.append("from_name", "davidcappelletto.it");
    formData.append("pagina", window.location.pathname);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result.success) throw new Error("Invio non riuscito");

      setFormState({ succeeded: true, submitting: false, error: false });
      trackEvent("form_inviato");
    } catch {
      setFormState({ succeeded: false, submitting: false, error: true });
    }
  };

  return (
      <section id="contatti" className="contact-section">
        <div className="contact-shell">
          <div className="contact-aside">
            <span className="contact-tag">{t.contacts}</span>
            <h2 className="section-title">{t.talk}</h2>
            <p className="contact-lead">{t.talkSub}</p>
            <ul className="contact-promises">
              {t.contactPromises.map((item) => (
                <li key={item}><span aria-hidden="true">✓</span>{item}</li>
              ))}
            </ul>
            <div className="contact-channels">
              <a href="https://wa.me/393481151160" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("click_whatsapp")} className="contact-channel">
                <span className="contact-channel-icon is-wa" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z"/></svg></span>
                <span><strong>WhatsApp</strong><small>{t.contactWaNote}</small></span>
              </a>
              <a href="mailto:contact@davidcappelletto.it" className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m2 7 10 6 10-6" /></svg></span>
                <span><strong>Email</strong><small>contact@davidcappelletto.it</small></span>
              </a>
              <a href="https://www.linkedin.com/in/david-cappelletto-703832306/" target="_blank" rel="noopener noreferrer" className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></span>
                <span><strong>LinkedIn</strong><small>David Cappelletto</small></span>
              </a>
            </div>
          </div>

          <div className="contact-card">
            <form className="contact-form" onSubmit={handleTrackedFormSubmit}>
              {formState.succeeded ? (
                <div className="contact-success">
                  <span aria-hidden="true">✓</span>
                  <p>{t.form.success}</p>
                </div>
              ) : (
                <>
                  <p className="contact-form-title">{t.contactFormTitle}</p>
                  <div className="contact-grid">
                    <label className="contact-field">
                      <span>{t.form.name}</span>
                      <input name="nome" type="text" required autoComplete="name" />
                    </label>
                    <label className="contact-field">
                      <span>{t.form.email}</span>
                      <input name="email" type="email" required autoComplete="email" />
                    </label>
                    <label className="contact-field contact-span-full">
                      <span>{t.form.activity}</span>
                      <input name="tipo_attivita" type="text" placeholder={t.contactActivityHint} />
                    </label>
                    <fieldset className="contact-field contact-span-full contact-budget">
                      <legend>{t.form.budget}</legend>
                      <div>
                        {t.form.budgetOptions.map((opt, i) => (
                          <label key={opt} className="contact-chip">
                            <input type="radio" name="budget" value={opt} required={i === 0} />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="contact-field contact-span-full">
                      <span>{t.form.msg}</span>
                      <textarea name="messaggio" required placeholder={t.contactMsgHint} />
                    </label>
                  </div>
                  {formState.error && <p className="contact-error">{t.form.error}</p>}
                  <button type="submit" disabled={formState.submitting} className="contact-submit">
                    {formState.submitting ? "…" : t.form.submit} <span aria-hidden="true">→</span>
                  </button>
                  <p className="contact-privacy">{t.contactPrivacy} <a href="/privacy">Privacy Policy</a>.</p>
                </>
              )}
            </form>
          </div>
        </div>
      </section>
  );
}
