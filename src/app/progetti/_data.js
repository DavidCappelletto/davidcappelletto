export const colors = {
  navy: "#14253C", navyDeep: "#0B1727", teal: "#229C8F", tealLight: "#B8EEE4",
  tealText: "#1E7E73", bg: "#F4F6F3", ink: "#142033", inkMuted: "#607084", line: "#D8DFDF",
};

export const statusConfig = {
  online: { color: "#28A978", progress: 100, it: "Online", en: "Online" },
  done: { color: "#397BD8", progress: 100, it: "Concluso", en: "Completed" },
  progress: { color: "#EFB652", progress: 64, it: "In costruzione", en: "In progress" },
  preview: { color: "#2BA89A", progress: 90, it: "In anteprima", en: "In preview" },
  idea: { color: "#DD5D67", progress: 22, it: "Idea / prototipo", en: "Idea / prototype" },
};

export const categoryLabels = {
  featured: { it: "In evidenza", en: "Featured" },
  solutions: { it: "Soluzioni e automazioni", en: "Solutions and automations" },
  lab: { it: "Laboratorio", en: "Lab" },
};

export const caseStudies = [
  {
    cardImage: "/projects/diama/card.webp", cardProgress: 100,
    slug: "azienda-hvac", category: "featured", status: "online", featured: true,
    imageSrc: "/projects/diama/home.webp", link: "https://diamaservice.it",
    it: {
      card: {tag: "Cliente · Sito web", place: "Sito web · CMS · tracciamento", facts: ["Circa 30 pagine, anche da telefono", "CMS per blog e pagine promozionali", "SEO tecnica e tracciamento"]},
      tag: "Cliente · Sito web", shortTitle: "DIAMA Service",
      title: "DIAMA Service: dal sistema progettuale al sito in produzione",
      client: "DIAMA Service", place: "Torino · con Stefania Bertone e Lara Bragagna",
      stack: "HTML · CSS · JavaScript · Decap CMS · Netlify · GA4/GTM",
      role: "Prototipo, sviluppo, CMS, tracciamento e messa online",
      intro: "Da un progetto Figma completo a un sito vero: fedele al design, comodo da telefono, aggiornabile dal cliente e misurabile.",
      cardText: "Ecosistema web multipagina con CMS, landing, SEO tecnico e tracking.",
      facts: ["Circa 30 pagine", "CMS e pagine promozionali", "SEO e tracciamento"],
      sections: [
        { h: "Un’azienda che stava crescendo", body: "DIAMA stava crescendo: nuovi servizi, una nuova sede e una comunicazione rifatta. Il mio compito era trasformare strategia, UX e grafica in un sito che reggesse contenuti, campagne e lavoro commerciale.", image: "/projects/diama/cover.png", mediaLabel: "Identità · contesto" },
        { h: "Prima il prototipo, poi il sito", body: "Prima dello sviluppo vero e proprio ho costruito un prototipo funzionante, l’ho mostrato in videochiamata e abbiamo corretto insieme navigazione, versione per telefono e gerarchie. Poi ho realizzato tutte le pagine restando fedele al progetto grafico.", image: "/projects/diama/prototype.png", mediaLabel: "Wireframe · prototipo" },
        { h: "Un sito statico che il team aggiorna da solo", body: "Con Decap CMS il team pubblica articoli e crea pagine promozionali in autonomia. Dei generatori trasformano i contenuti in pagine statiche, così il sito resta veloce, sicuro e semplice da mantenere.", image: "/projects/diama/cms-dashboard.png", mediaLabel: "Decap CMS · contenuti" },
        { h: "Collegato a vendite e campagne", body: "Form, WhatsApp, Search Console, GTM, GA4 e Meta Pixel collegano il sito ai contatti e alle campagne. Gestione dei cookie, redirect, sitemap e dati strutturati completano la messa online.", image: "/projects/diama/tracking.svg", mediaLabel: "Tracciamento · architettura" },
        { h: "Pensato prima di tutto per il telefono", body: "Gran parte delle richieste arriva dal telefono. Menu compatto, pulsante del preventivo sempre visibile e WhatsApp a un tocco: chi vuole contattare l’azienda ci arriva in pochi passaggi anche da uno schermo piccolo.", image: "/projects/diama/mobile.webp", mediaLabel: "Telefono · contatto" },
      ],
      results: ["Circa 30 pagine, anche da telefono", "CMS usato ogni giorno dal team", "Blog e pagine promozionali riutilizzabili", "SEO tecnica e redirect", "Tracciamento e gestione dei cookie", "Pubblicazione e migrazione su Netlify"],
    },
    en: {
      card: {tag: "Client · Website", place: "Web development · CMS · tracking", facts: ["About 30 responsive pages", "CMS for blog and landing pages", "Technical SEO and tracking"]},
      tag: "Client · Web development", shortTitle: "DIAMA Service",
      title: "DIAMA Service: from design system to production website", client: "DIAMA Service",
      place: "Turin · with Stefania Bertone and Lara Bragagna", stack: "HTML · CSS · JavaScript · Decap CMS · Netlify · GA4/GTM",
      role: "Prototype, development, CMS, tracking and launch", intro: "Turning a complete Figma system into a real website: responsive, editable and measurable.",
      cardText: "A multi-page web ecosystem with CMS, landing pages, technical SEO and tracking.", facts: ["About 30 pages", "CMS and landing pages", "SEO and tracking"],
      sections: [
        { h: "A new identity needed a matching digital system", body: "DIAMA was growing through new services, a new office and redesigned communication. My role was to turn strategy, UX and UI into a site supporting content, campaigns and sales.", image: "/projects/diama/cover.png", mediaLabel: "Identity · context" },
        { h: "From prototype to production", body: "I built a working prototype, reviewed it live over video calls and adjusted navigation, responsive behaviour and hierarchy before developing the multi-page system.", image: "/projects/diama/prototype.png", mediaLabel: "Wireframe · prototype" },
        { h: "Static, but genuinely editable", body: "Decap CMS lets the team publish articles and create campaign landing pages while dedicated generators keep the output static and secure.", image: "/projects/diama/cms-dashboard.png", mediaLabel: "Decap CMS · content" },
        { h: "Connected to the business", body: "Forms, WhatsApp, Search Console, GTM, GA4 and Meta Pixel connect communication, contacts and campaigns.", image: "/projects/diama/tracking.svg", mediaLabel: "Tracking · architecture" },
        { h: "Mobile first, for real", body: "Many enquiries come from phones. Compact menu, quote button always visible and WhatsApp one tap away: the path to contact stays short on small screens.", image: "/projects/diama/mobile.webp", mediaLabel: "Mobile · contact" },
      ], results: ["About 30 responsive pages", "CMS used by the team", "Reusable blog and landing pages", "Technical SEO and redirects", "Tracking and consent", "Netlify deploy and migration"],
    },
  },
  {
    cardImage: "/projects/maybe-design/cover.webp", cardProgress: 64,
    "slug": "maybe-design",
    "category": "featured",
    "status": "progress",
    "featured": true,
    "imageSrc": "/projects/maybe-design/carezza-pair.webp",
    "it": {
      card: {tag: "Prodotto · App con AI", place: "UX/UI · AI · app web", facts: ["Nuove idee da una foto", "Versioni a confronto", "Stime indicative dei costi"], status: "In fase di test", note: "Beta privata"},
      "tag": "Prodotto indipendente · Beta privata",
      "shortTitle": "Maybe Design",
      "title": "Maybe Design: dalla foto di una stanza a un prodotto digitale",
      "client": "Prodotto digitale indipendente",
      "place": "Beta Family & Friends a invito",
      "stack": "React · TypeScript · Vite · Express · Supabase · Render · AI generativa",
      "role": "Product strategy, UX/UI, sviluppo e coordinamento QA",
      "intro": "Un’app web in beta privata: carichi la foto di un ambiente, provi nuove idee, confronti le versioni e, quando i dati lo permettono, ottieni una prima stima orientativa dei costi.",
      "cardText": "Dalla foto alle idee: nuove proposte, versioni a confronto e prime stime indicative dei costi.",
      "facts": [
        "Beta privata a invito",
        "Pensata per il telefono",
        "Generazione e versioni"
      ],
      "sections": [
        {
          "h": "Dal lago al villaggio di Natale",
          "body": "Nel test creativo outdoor al Lago di Carezza, la richiesta «Un villaggio di natale» trasforma la riva innevata in un villaggio illuminato. La vista Affiancate conserva la foto di partenza accanto alla proposta V1.",
          "image": "/projects/maybe-design/carezza-stacked.webp",
          "mediaLabel": "Affiancate · originale e risultato V1"
        },
        {
          "h": "Confrontare dal telefono",
          "body": "La modalità Slider permette di scorrere tra le immagini. I due comandi Zoom aprono separatamente originale e risultato per valutarne i dettagli prima di perfezionare una versione.",
          "image": "/projects/maybe-design/carezza-slider.webp",
          "mediaLabel": "Slider e zoom · schermata da telefono"
        },
        {
          "h": "La stima arriva con il suo grado di affidabilità",
          "body": "In questo paesaggio le superfici non sono misurate. L’intervallo 0–0 € con affidabilità bassa non consente di quantificare un intervento. Per valutare i costi servono misure e un preventivo professionale.",
          "image": "/projects/maybe-design/carezza-estimate.webp",
          "mediaLabel": "Stima AI · superfici non misurate"
        }
      ],
      "results": [
        "Percorso dalla foto alla trasformazione",
        "Nuove versioni e ritocchi nella beta privata",
        "Stime orientative dei costi quando disponibili",
        "Interfaccia che si adatta allo schermo, immagini al centro",
        "Account, crediti e progetti cloud in collaudo",
        "Pagina di presentazione per privati e aziende, separata dalla beta",
        "Nessuna disponibilità pubblica dichiarata"
      ]
    },
    "en": {
      card: {tag: "Product · AI web app", place: "UX/UI · AI · web app", facts: ["Photo-based redesign", "Versions and comparison", "Indicative cost estimates"], status: "In testing", note: "Private beta"},
      "tag": "Independent product · Private beta",
      "shortTitle": "Maybe Design",
      "title": "Maybe Design: from photographic redesign to a digital product",
      "client": "Independent digital product",
      "place": "Invite-only Family & Friends beta",
      "stack": "React · TypeScript · Vite · Express · Supabase · Render · Generative AI",
      "role": "Product strategy, UX/UI, development and QA coordination",
      "intro": "A private-beta web app for exploring redesign ideas from a photograph, comparing versions and, when available, receiving an indicative cost estimate.",
      "cardText": "From photo to new ideas: redesign, version comparisons and indicative cost estimates.",
      "facts": [
        "Invite-only private beta",
        "Mobile-first UX",
        "Generation and versions"
      ],
      "sections": [
        {
          "h": "From Lake Carezza to a Christmas village",
          "body": "In this outdoor creative test, a request for a Christmas village transformed the snowy lakeshore into a village lit for the evening. The comparison keeps the original photograph alongside version one.",
          "image": "/projects/maybe-design/carezza-stacked.webp",
          "mediaLabel": "Original photograph and generated V1"
        },
        {
          "h": "Comparing on a phone",
          "body": "The slider reveals the changes. Separate zoom controls let you inspect the original and the result before refining a version.",
          "image": "/projects/maybe-design/carezza-slider.webp",
          "mediaLabel": "Slider and zoom · mobile interface"
        },
        {
          "h": "Reading the estimate in context",
          "body": "The surfaces in this landscape were never measured. The low-confidence €0–€0 range cannot establish a project cost. Reliable budgeting requires measurements and a professional quote.",
          "image": "/projects/maybe-design/carezza-estimate.webp",
          "mediaLabel": "AI estimate · unmeasured surfaces"
        }
      ],
      "results": [
        "Photo-to-redesign UX workflow",
        "Private-beta redesign and iterations",
        "Indicative cost estimates when available",
        "Responsive interface with photography first",
        "Accounts, credits and cloud projects in testing",
        "Separate B2C/B2B landing",
        "No misleading claim of public availability"
      ]
    }
  },
  {
    cardProgress: 90,
    slug: "infermiera-althea", category: "featured", status: "preview", featured: true,
    imageSrc: "/projects/althea/cover.webp",
    it: {
      card: {tag: "Cliente · Sito web", place: "Sito professionale · SEO locale", facts: ["12 pagine in Astro", "Form e WhatsApp", "Testi a norma sanitaria"]},
      tag: "Cliente · Sito professionale", shortTitle: "Infermiera Althea",
      title: "Infermiera Althea: il sito di un’infermiera a domicilio, rifatto da zero",
      client: "Dott.ssa Althea Vignando · infermiera libera professionista", place: "Provincia di Pordenone",
      stack: "Astro · TypeScript · Tailwind · Netlify Forms",
      role: "Struttura, testi, design, sviluppo e SEO locale",
      intro: "Dal vecchio sito Wix a un sito veloce e chiaro: chi cerca assistenza a domicilio capisce subito cosa trova e come prenotare, anche da smartphone.",
      cardText: "Sito professionale per un’infermiera a domicilio: servizi chiari, contatto rapido, testi a norma.",
      facts: ["12 pagine", "Form e WhatsApp", "Testi a norma"],
      sections: [
        { h: "Chi cerca, spesso cerca per un familiare", body: "La home dice subito chi è Althea, cosa fa e dove lavora. Due pulsanti: prenotare o vedere i servizi. Nessun passaggio in più.", image: "/projects/althea/cover.webp", mediaLabel: "Home · primo impatto" },
        { h: "Ogni prestazione ha la sua pagina", body: "Cosa comprende il servizio e come si organizza l’appuntamento, senza gergo. I testi rispettano le regole sulla pubblicità sanitaria.", image: "/projects/althea/servizi.webp", mediaLabel: "Servizi · contenuti" },
        { h: "Pensato per il telefono", body: "WhatsApp sempre a portata di dito, form gestiti da Netlify, pagine statiche che si aprono subito. I comuni serviti sono in pagina per la ricerca locale.", image: "/projects/althea/mobile.webp", mediaLabel: "Telefono · contatto" },
      ],
      results: ["12 pagine statiche in Astro", "Form Netlify e WhatsApp", "Comuni serviti per la SEO locale", "Testi a norma per la pubblicità sanitaria", "Pensato per il telefono", "In anteprima, in attesa del dominio"],
    },
    en: {
      card: {tag: "Client · Website", place: "Professional website · local SEO", facts: ["12 pages in Astro", "Forms and WhatsApp", "Healthcare-compliant copy"]},
      tag: "Client · Professional website", shortTitle: "Infermiera Althea",
      title: "Infermiera Althea: a home-care nurse’s website, rebuilt from scratch",
      client: "Althea Vignando · freelance nurse", place: "Province of Pordenone",
      stack: "Astro · TypeScript · Tailwind · Netlify Forms",
      role: "Structure, copy, design, development and local SEO",
      intro: "From an old Wix site to a fast, clear one: people looking for home care see right away what is offered and how to book, even on a phone.",
      cardText: "Professional website for a home-care nurse: clear services, quick contact, compliant copy.",
      facts: ["12 pages", "Forms and WhatsApp", "Compliant copy"],
      sections: [
        { h: "People often search on behalf of a relative", body: "The home page says who Althea is, what she does and where. Two buttons: book or see the services. Nothing in between.", image: "/projects/althea/cover.webp", mediaLabel: "Home · first impression" },
        { h: "Every service has its own page", body: "What the service includes and how the visit is arranged, in plain words. Copy follows Italian rules on healthcare advertising.", image: "/projects/althea/servizi.webp", mediaLabel: "Services · content" },
        { h: "Built for the phone", body: "WhatsApp always within reach, Netlify forms, static pages that open instantly. Served towns are listed on the page for local search.", image: "/projects/althea/mobile.webp", mediaLabel: "Mobile · contact" },
      ],
      results: ["12 static pages in Astro", "Netlify forms and WhatsApp", "Served towns for local SEO", "Copy compliant with healthcare advertising rules", "Built for smartphones", "In preview, waiting for the domain"],
    },
  },
  {
    slug: "tre-tasti", category: "featured", status: "progress", featured: true,
    imageSrc: "/projects/tre-tasti/cover.webp", cardProgress: 75,
    it: {
      card: { tag: "Prodotto · Automazione", place: "Promemoria WhatsApp · risposta a un tocco", facts: ["Promemoria automatici", "Confermo, rinvio o disdetta", "Parte dal gestionale esistente"], status: "In collaudo", note: "Demo" },
      tag: "Prodotto · Automazione WhatsApp", shortTitle: "Tre Tasti", title: "Tre Tasti: promemoria WhatsApp con risposta a un tocco",
      client: "Prodotto · nato da un caso reale, reso anonimo", place: "Sanità privata · benessere · bellezza", stack: "n8n · WhatsApp Business · integrazione col gestionale",
      role: "Analisi, progettazione del flusso e sviluppo", intro: "Un promemoria su WhatsApp con tre pulsanti: confermo, devo rinviare, richiedo disdetta. Il cliente risponde con un tocco e la segreteria vede l’esito senza fare telefonate.",
      cardText: "Promemoria WhatsApp con tre risposte a un tocco, per chi lavora su appuntamento.", facts: ["Tre risposte", "Controllo umano", "Caso anonimo"],
      sections: [
        { h: "Nato da un caso reale", body: "Il punto di partenza è l’analisi di uno studio dentistico: come vengono registrati gli appuntamenti, chi li ricorda e cosa succede quando un paziente non risponde. Nel caso pubblico nomi, indirizzi e dati sanitari sono sostituiti.", image: "/projects/tre-tasti/whatsapp.webp", mediaLabel: "Messaggio reale · dati anonimizzati" },
        { h: "Prima le regole, poi il messaggio", body: "Tempi, consenso e completezza dei dati vengono verificati prima di ogni invio. Se manca qualcosa, il promemoria non parte e passa al controllo umano.", image: "/projects/tre-tasti/flow.svg", mediaLabel: "Regole · verifica" },
        { h: "Tre risposte, nessuna telefonata", body: "Confermo chiude il giro. Devo rinviare e Richiedo disdetta arrivano alla segreteria come attività da gestire. Testi e tempi si adattano a ogni attività che lavora su appuntamento; i risultati su assenze e tempo risparmiato verranno pubblicati solo dopo una verifica sul campo.", image: "/projects/tre-tasti/validation.svg", mediaLabel: "Validazione · esiti" },
      ], results: ["Processo mappato su un caso reale", "Tre risposte a un tocco", "Regole ed eccezioni esplicite", "Controllo umano previsto", "Adattabile per settore", "Risultati da misurare"],
    },
    en: {
      card: { tag: "Product · Automation", place: "WhatsApp reminders · one-tap replies", facts: ["Automatic reminders", "Confirm, reschedule or cancel", "Built on the existing software"], status: "In testing", note: "Demo" },
      tag: "Product · WhatsApp automation", shortTitle: "Tre Tasti", title: "Tre Tasti: WhatsApp reminders with one-tap replies",
      client: "Product · born from a real, anonymised case", place: "Private healthcare · wellness · beauty", stack: "n8n · WhatsApp Business · practice software integration",
      role: "Analysis, workflow design and development", intro: "A WhatsApp reminder with three buttons: confirm, reschedule, cancel. The client replies with one tap and the front desk sees the outcome without making calls.",
      cardText: "WhatsApp reminders with three one-tap replies, for businesses that work by appointment.", facts: ["Three replies", "Human review", "Anonymous case"],
      sections: [
        { h: "Born from a real case", body: "It started from the analysis of a dental practice: how appointments are recorded, who sends reminders and what happens when a patient does not reply. In the public case, names, addresses and health data are replaced.", image: "/projects/tre-tasti/whatsapp.webp", mediaLabel: "Real message · anonymised data" },
        { h: "Rules first, then the message", body: "Timing, consent and data completeness are checked before every send. If something is missing, the reminder does not go out and moves to human review.", image: "/projects/tre-tasti/flow.svg", mediaLabel: "Rules · checks" },
        { h: "Three replies, no phone calls", body: "Confirm closes the loop. Reschedule and Cancel reach the front desk as tasks to handle. Copy and timing adapt to any appointment-based business; results on no-shows and saved time will be published only after field verification.", image: "/projects/tre-tasti/validation.svg", mediaLabel: "Validation · outcomes" },
      ], results: ["Process mapped on a real case", "Three one-tap replies", "Explicit rules and exceptions", "Human review included", "Adaptable by sector", "Results to measure"],
    },
  },
  {
    cardProgress: 70,
    slug: "forma-allenamento", category: "featured", status: "progress", featured: true,
    link: "/forma",
    imageSrc: "/projects/forma-app/card.webp",
    it: {
      card: {tag: "Prodotto · App web", place: "App web · allenamento in palestra", facts: ["60 esercizi illustrati", "Circuiti guidati", "Calendario sessioni"]},
      appLinkLabel: "Entra nella beta →",
      tag: "Prodotto · Prototipo in uso", shortTitle: "FORMA Allenamento",
      title: "FORMA Allenamento: la scheda della palestra, sul telefono",
      client: "Prodotto personale", place: "App web per il telefono · usata in palestra",
      stack: "HTML · CSS · JavaScript · PWA · Netlify",
      role: "Ideazione, UX, design e sviluppo",
      intro: "Nata per allenarsi senza la fotocopia della scheda in mano: circuiti, esercizi illustrati e calendario in un’app che si usa dal telefono, senza account.",
      cardText: "Web app di allenamento: circuiti guidati, 60 esercizi illustrati, calendario e progressi.",
      facts: ["60 esercizi", "Circuiti guidati", "Nessun account"],
      sections: [
        { h: "Dalla fotocopia al telefono", body: "La scheda cartacea diventa un percorso: cardio, mobilità e circuiti di forza nell’ordine giusto. Si sceglie il circuito del giorno e si parte.", image: "/projects/forma-app/oggi.webp", mediaLabel: "Allenamento di oggi" },
        { h: "Un archivio di esercizi comodo da consultare", body: "60 esercizi illustrati, con filtri per colore della scheda, muscolo e attrezzo. Le varianti non ancora verificate sono segnalate come tali.", image: "/projects/forma-app/esercizi.webp", mediaLabel: "Archivio · filtri" },
        { h: "Si adatta durante l’allenamento", body: "Circuiti consecutivi o alternativi, esercizi sostituibili al primo giro, sessioni salvate nel calendario. I dati restano sul telefono.", image: "/projects/forma-app/sessione.webp", mediaLabel: "Sessione · scelte" },
      ],
      results: ["60 esercizi illustrati", "Filtri per scheda, muscolo e attrezzo", "Circuiti consecutivi o alternativi", "Calendario e storico sessioni", "Si installa come app dal telefono", "Nessun account, dati in locale"],
    },
    en: {
      appLinkLabel: "Join the beta →",
      card: {tag: "Product · Web app", place: "Web app · gym training", facts: ["60 illustrated exercises", "Guided circuits", "Session calendar"]},
      tag: "Product · Prototype in use", shortTitle: "FORMA Training",
      title: "FORMA Training: the gym workout sheet, on your phone",
      client: "Personal product", place: "Mobile web app · used at the gym",
      stack: "HTML · CSS · JavaScript · PWA · Netlify",
      role: "Concept, UX, design and development",
      intro: "Built to train without carrying a printed workout sheet: circuits, illustrated exercises and a calendar in an app you use from your phone, no account needed.",
      cardText: "Training web app: guided circuits, 60 illustrated exercises, calendar and progress.",
      facts: ["60 exercises", "Guided circuits", "No account"],
      sections: [
        { h: "From paper sheet to phone", body: "The paper sheet becomes a path: cardio, mobility and strength circuits in the right order. Pick today’s circuit and start.", image: "/projects/forma-app/oggi.webp", mediaLabel: "Today’s workout" },
        { h: "An exercise library people actually use", body: "60 illustrated exercises, filtered by sheet colour, muscle and equipment. Variants not yet verified are flagged as such.", image: "/projects/forma-app/esercizi.webp", mediaLabel: "Library · filters" },
        { h: "It adapts while you train", body: "Consecutive or alternating circuits, exercises you can swap on the first round, sessions saved to the calendar. Data stays on the phone.", image: "/projects/forma-app/sessione.webp", mediaLabel: "Session · choices" },
      ],
      results: ["60 illustrated exercises", "Filters by sheet, muscle and equipment", "Consecutive or alternating circuits", "Calendar and session history", "Installs as an app on the phone", "No account, local data"],
    },
  },
  {
    slug: "forma", category: "lab", status: "progress",
    imageSrc: "/projects/forma/card.webp",
    it: {
      tag: "Prodotto · Prima della beta", shortTitle: "FORMA Gyms", title: "FORMA Gyms: dall’allenamento guidato a un gioco",
      client: "Prodotto personale", place: "Idea interattiva · iscrizioni prima della beta",
      stack: "Pagina indipendente · piccola demo · Netlify Forms", role: "Ideazione, product design, direzione visiva e sviluppo",
      intro: "Nata da un’esigenza concreta in palestra, FORMA è diventata l’idea di un gioco: palestre, progressi e compagni da far crescere in un mondo da esplorare.",
      cardText: "Un gioco legato all’allenamento, con arene, compagni che crescono e una piccola demo.", facts: ["6 famiglie di arene", "3 compagni · 4 stadi", "Piccola demo"],
      sections: [
        { h: "Dalla scheda a un mondo di gioco", body: "Il punto di partenza era semplice: allenarsi senza una fotocopia in mano. Poi il progetto è cresciuto, e palestra, missioni e progressi sono diventati un territorio da conquistare.", image: "/projects/forma/v32-hero.png", mediaLabel: "V32 · visione" },
        { h: "Far vedere l’idea, dicendo cosa esiste già", body: "Il distretto Hero e le sei famiglie di arene mostrano la direzione grafica. La piccola demo racconta come funzionerà il gioco; il prototipo tecnico è un’altra cosa, e lo dico chiaramente.", image: "/projects/forma/v32-world.png", mediaLabel: "Arene · sistema visivo" },
        { h: "Il progresso diventa visibile", body: "Bruk, Zik e Nex hanno ruoli e caratteri diversi. Quattro stadi di evoluzione trasformano badge e traguardi in un cambiamento che si vede subito.", image: "/projects/forma/v32-companions.png", mediaLabel: "Compagni · evoluzione" },
        { h: "Misurare l’interesse prima della beta", body: "La pagina di presentazione spiega cosa esiste oggi, cosa è ancora un’idea e cosa verrà provato. Le iscrizioni servono a capire quanto interesse c’è prima di investire nella beta pubblica.", image: "/projects/forma/v32-preregistration.png", mediaLabel: "Pre-beta · validazione" },
        { h: "Pensata per chi è in palestra", body: "La pagina nasce per il telefono: titolo e iscrizione nella prima schermata, poi il gioco spiegato in pochi passi brevi.", image: "/projects/forma/mobile.webp", mediaLabel: "Telefono · pagina di presentazione" },
      ], results: ["6 famiglie di arene", "3 compagni e 4 stadi di evoluzione", "Piccola demo del distretto Hero", "Pagina di presentazione indipendente", "Iscrizioni raccolte con Netlify Forms", "Prototipo tecnico tenuto separato"],
    },
    en: {
      tag: "Product · Pre-beta", shortTitle: "FORMA Gyms", title: "FORMA Gyms: from guided training to a fitness-game world",
      client: "Own product", place: "Interactive concept · pre-beta registration", stack: "Standalone landing · micro-demo · Netlify Forms",
      role: "Concept, product design, visual direction and development", intro: "Born from a real gym need, FORMA evolved into a fitness-game concept where gyms, progress and companions become a world to explore.",
      cardText: "A pre-beta fitness game with arenas, evolving companions and a narrative micro-demo.", facts: ["6 arena families", "3 companions · 4 stages", "Pre-beta micro-demo"],
      sections: [
        { h: "From training sheet to fitness-game world", body: "The starting point was simple: training without carrying a photocopy. The project then expanded, turning gyms, missions and progress into a territory to conquer.", image: "/projects/forma/v32-hero.png", mediaLabel: "V32 · vision" },
        { h: "Showing the promise without pretending it is finished", body: "Hero District and six arena families make the visual direction tangible. The micro-demo explains the intended loop, while the technical prototype remains explicitly separate.", image: "/projects/forma/v32-world.png", mediaLabel: "Arenas · visual system" },
        { h: "Progress becomes visible", body: "Bruk, Zik and Nex have different roles and personalities. Four evolution stages turn badges and goals into an immediate visual change, not just a number.", image: "/projects/forma/v32-companions.png", mediaLabel: "Companions · evolution" },
        { h: "Validating interest before beta", body: "The landing page clarifies what exists today, what remains a concept and what will be tested. Registration is prepared to measure real interest before investing in a public beta.", image: "/projects/forma/v32-preregistration.png", mediaLabel: "Pre-beta · validation" },
        { h: "Built for people at the gym", body: "The landing page is designed for phones: headline and registration on the first screen, then the game loop in short steps.", image: "/projects/forma/mobile.webp", mediaLabel: "Mobile · landing" },
      ], results: ["6 visual arena families", "3 companions and 4 evolution stages", "Hero District narrative micro-demo", "Standalone pre-beta landing", "Registration prepared with Netlify Forms", "Technical prototype kept separate"],
    },
  },
  {
    slug: "geofire", category: "lab", status: "online",
    imageSrc: "/projects/geofire/app.webp", appLink: "https://geofire.davidcappelletto.it",
    it: {
      tag: "Prodotto · Dati e visualizzazione", shortTitle: "Geo·FIRE", title: "Geo·FIRE: libertà finanziaria, dati e geografia",
      client: "Progetto personale", place: "App web interattiva · online", stack: "React · D3 · motore geografico · simulazioni finanziarie",
      role: "Ideazione, design, sviluppo e verifica", intro: "Un mappamondo interattivo per esplorare come la libertà finanziaria cambia fra paesi e modelli FIRE.",
      cardText: "Un globo interattivo con 175 paesi e tre modelli di libertà finanziaria.", facts: ["175 paesi", "3 modelli FIRE", "34.560 test"], appLinkLabel: "Prova l’app →",
      sections: [
        { h: "Da una domanda a un mappamondo", body: "L’idea era capire in quali paesi un patrimonio rende già finanziariamente liberi e quanto manca negli altri.", image: "/projects/geofire/app.webp", mediaLabel: "Globo · paesi" },
        { h: "Prima i calcoli, poi l’interfaccia", body: "Le formule e i modelli FIRE, Coast e Barista sono stati verificati contro simulazioni mese per mese: l’interfaccia mostra i risultati di calcoli già controllati.", image: "/projects/geofire/calcoli.webp", mediaLabel: "Modelli · simulazioni" },
        { h: "Funzionare su ogni dispositivo", body: "Confini, ricerca, confronto, temi e bandiere dovevano funzionare su dispositivi diversi. Le bandiere sono state disegnate nel progetto per evitare incompatibilità.", image: "/projects/geofire/chiaro.webp", mediaLabel: "Compatibilità · interfaccia" },
        { h: "Come ci sono arrivato", body: "Ho diviso il problema in parti, verificato i numeri, migliorato l’interfaccia guardando gli screenshot e rifinito a mano gli ultimi dettagli.", image: "/projects/geofire/globo.webp", mediaLabel: "Metodo · iterazione" },
        { h: "Il globo sul telefono", body: "Su telefono il globo si ruota col dito e si ingrandisce col pizzico. Scheda del paese, grafico e numeri si leggono senza zoom e senza scroll orizzontale.", image: "/projects/geofire/mobile.webp", mediaLabel: "Telefono · globo" },
      ], results: ["175 paesi con confini reali", "FIRE, Coast e Barista", "34.560 combinazioni verificate", "Ricerca e confronto paesi", "Computer e telefono", "App online sul proprio dominio"],
    },
    en: {
      tag: "Product · Data visualisation", shortTitle: "Geo·FIRE", title: "Geo·FIRE: financial freedom through data and geography",
      client: "Own project", place: "Interactive web app · online", stack: "React · D3 · geographic engine · financial simulations",
      role: "Concept, design, development and verification", intro: "An interactive globe exploring how financial freedom changes across countries and FIRE models.",
      cardText: "An interactive globe with 175 countries and three financial-freedom models.", facts: ["175 countries", "3 FIRE models", "34,560 tests"], appLinkLabel: "Try the app →",
      sections: [
        { h: "A question made explorable", body: "The idea was to understand where a portfolio already enables financial freedom and how long it takes elsewhere.", image: "/projects/geofire/app.webp", mediaLabel: "Globe · countries" },
        { h: "Calculations before interface", body: "Formulas and FIRE, Coast and Barista models were checked against month-by-month simulations.", image: "/projects/geofire/calcoli.webp", mediaLabel: "Models · simulations" },
        { h: "Built for real browsers", body: "Borders, search, comparison, themes and flags had to work across devices. Flags were drawn to avoid incompatibility.", image: "/projects/geofire/chiaro.webp", mediaLabel: "Compatibility · UI" },
        { h: "Method is part of the result", body: "Decompose the problem, verify the numbers, iterate through screenshots and refine the final experience manually.", image: "/projects/geofire/globo.webp", mediaLabel: "Method · iteration" },
        { h: "The globe in your pocket", body: "On phones the globe rotates with a finger and zooms with a pinch. Country card, chart and numbers stay readable with no zoom and no horizontal scroll.", image: "/projects/geofire/mobile.webp", mediaLabel: "Mobile · globe" },
      ], results: ["175 countries with real borders", "FIRE, Coast and Barista", "34,560 verified combinations", "Country search and comparison", "Desktop and mobile", "Live on its own domain"],
    },
  },
  {
    slug: "palestra-white-label", category: "solutions", status: "done", imageSrc: "/projects/palestra/cover.webp",
    it: {
      tag: "Modello riutilizzabile · Palestre", shortTitle: "Pagina per palestre", title: "Una pagina per palestre, nata da un caso vero",
      client: "Caso reso anonimo e riutilizzabile", place: "Pensata per il telefono", stack: "HTML · CSS · JavaScript · Netlify",
      role: "Strategia, copy, design e prototipo", intro: "Un modello di pagina per presentare corsi e lezioni di prova e trovare nuovi iscritti in zona. Nato da un caso reale, si adatta ad altre palestre.",
      cardText: "Pagina pensata per il telefono, adattabile a corsi, lezioni di prova e nuovi iscritti in zona.", facts: ["Per il telefono", "Riutilizzabile", "Contatto rapido"],
      sections: [
        { h: "Un progetto nato per una palestra vera", body: "La prima versione era pensata per una piccola palestra. Prima di presentarla è emerso che gli spazi erano già pieni e non servivano altre richieste. È un’informazione utile, e la lascio nel racconto.", image: "/projects/palestra/cover.webp", mediaLabel: "Spazio · contesto" },
        { h: "Da un caso singolo a un modello", body: "Ho tolto i riferimenti alla palestra e reso la struttura riutilizzabile. Il caso non vanta risultati mai misurati: mostra una base pronta per le palestre che cercano nuovi iscritti.", image: "/projects/palestra/courses.webp", mediaLabel: "Corsi · proposta" },
        { h: "Una pagina che porta al contatto", body: "Ordine dei contenuti, lezione di prova, corsi, recensioni della zona e pulsanti di contatto accompagnano dalla prima visita alla richiesta, soprattutto da telefono.", image: "/projects/palestra/cover.webp", mediaLabel: "Telefono · contatto" },
        { h: "Il contatto sempre a portata di pollice", body: "Corsi in schede leggibili, ognuna con la sua richiesta di informazioni. In basso restano fissi Chiamaci e Richiedi info.", image: "/projects/palestra/mobile.webp", mediaLabel: "Telefono · corsi" },
      ], results: ["Caso reso anonimo", "Struttura riutilizzabile", "Pensata per il telefono", "Contenuti che portano alla prova", "Contatto rapido in zona", "Pronta da adattare"],
    },
    en: {
      tag: "White-label · Gyms", shortTitle: "Gym landing page", title: "A landing page built from a real need",
      client: "Anonymised reusable case", place: "Mobile-first solution", stack: "HTML · CSS · JavaScript · Netlify",
      role: "Strategy, copy, design and prototype", intro: "A white-label base for courses, trials and local acquisition, born from a real case.",
      cardText: "A mobile-first structure for courses, trials and local lead generation.", facts: ["Mobile-first", "White-label", "Local CTA"],
      sections: [
        { h: "A proposal born from a real context", body: "The first version was designed for a small gym. A full, limited space did not need more enquiries: a useful constraint, not a failure to hide.", image: "/projects/palestra/cover.webp", mediaLabel: "Space · context" },
        { h: "Separate the need from one business", body: "The structure was anonymised and made white-label. It shows a concrete base for gyms that genuinely need acquisition.", image: "/projects/palestra/courses.webp", mediaLabel: "Courses · offer" },
        { h: "A page built for contact", body: "Hierarchy, trial, courses, local trust and calls to action move visitors towards a simple enquiry, especially on mobile.", image: "/projects/palestra/cover.webp", mediaLabel: "Mobile · conversion" },
        { h: "Contact always within thumb reach", body: "Courses in readable cards, each with its own enquiry button. Call and Request info stay fixed at the bottom.", image: "/projects/palestra/mobile.webp", mediaLabel: "Mobile · courses" },
      ], results: ["Anonymised case", "White-label structure", "Mobile-first design", "Trial-oriented content", "Local CTA", "Ready to adapt"],
    },
  },
  {
    slug: "maybes-shop", category: "solutions", status: "done", imageSrc: "/projects/maybes/flow.svg",
    it: {
      tag: "Automazione · Esperimento concluso", shortTitle: "Maybe’s Shop", title: "Maybe’s Shop: un negozio per provare un flusso automatico",
      client: "Progetto sperimentale", place: "Shopify · Printful · Gelato", stack: "Shopify · stampa su richiesta · tracciamento ordini",
      role: "Brand, store, integrazioni e test end-to-end", intro: "Un esperimento su ordine, produzione e spedizione senza magazzino o interventi manuali.",
      cardText: "Ordine, produzione, spedizione e tracking senza magazzino.", facts: ["2 fornitori", "Zero magazzino", "Test conclusi"],
      sections: [
        { h: "Il negozio come banco di prova", body: "Volevo capire se più servizi potevano lavorare insieme, dall’ordine alla spedizione, senza che il negozio online diventasse un secondo lavoro manuale.", image: "/projects/maybes/cover.jpg", mediaLabel: "Store · brand" },
        { h: "Dall’ordine alla produzione", body: "Shopify riceveva l’ordine e lo passava ai servizi print-on-demand. Printful e Gelato sono stati provati su prodotti diversi per verificare il ciclo completo.", image: "/projects/maybes/flow.svg", mediaLabel: "Ordine · produzione" },
        { h: "Un esperimento chiuso a test finiti", body: "I test sono stati completati e lo shop è stato chiuso per non pagare Shopify senza un’attività commerciale. Quello che resta, e si può riusare, è il processo.", image: "/projects/maybes/flow.svg", mediaLabel: "Chiusura · apprendimento" },
      ], results: ["Printful e Gelato testati", "Ciclo completo verificato", "Nessun magazzino", "Tracciamento della spedizione per il cliente", "Esperimento concluso", "Chiuso per evitare costi"],
    },
    en: {
      tag: "Automation · Completed experiment", shortTitle: "Maybe’s Shop", title: "Maybe’s Shop: the store was the test, the workflow the product",
      client: "Experimental project", place: "Shopify · Printful · Gelato", stack: "Shopify · print-on-demand · order tracking",
      role: "Brand, store, integrations and end-to-end testing", intro: "An experiment on order, production and shipping without stock or manual steps.",
      cardText: "Order, production, shipping and tracking without a warehouse.", facts: ["2 suppliers", "No warehouse", "Tests complete"],
      sections: [
        { h: "The store as test bench", body: "The goal was not just selling a shirt, but testing whether several services could work together without creating a second manual job.", image: "/projects/maybes/cover.jpg", mediaLabel: "Store · brand" },
        { h: "From order to production", body: "Shopify received the order and passed it to print-on-demand services. Printful and Gelato were tested across different products.", image: "/projects/maybes/flow.svg", mediaLabel: "Order · production" },
        { h: "A deliberately completed experiment", body: "Testing was completed. The shop was closed to avoid Shopify costs without an active business. The reusable value is the process.", image: "/projects/maybes/flow.svg", mediaLabel: "Closure · learning" },
      ], results: ["Printful and Gelato tested", "Full cycle verified", "No warehouse", "Tracking to customer", "Experiment completed", "Closed to avoid costs"],
    },
  },
  {
    slug: "mappa-ikigai", category: "lab", status: "online", imageSrc: "/projects/ikigai/cover.webp", link: "/ikigai",
    it: {
      tag: "Prodotto · Online", shortTitle: "Mappa Ikigai", title: "Mappa Ikigai: una conversazione che diventa una mappa",
      client: "Prodotto personale", place: "Online · gratis, con parola d'accesso",
      stack: "HTML · JavaScript · three.js · Claude API · Netlify", role: "Ideazione, UX, direzione visiva, mascotte e sviluppo",
      intro: "Un test ikigai in forma di chat: Iki fa otto domande, le risposte accendono quattro cristalli 3D e ciò che resta staccato diventa una missione concreta.",
      cardText: "Otto domande in chat, quattro cristalli 3D e missioni per colmare ciò che manca.", facts: ["8 domande in chat", "4 cristalli 3D", "Missioni con Iki"],
      sections: [
        { h: "Una conversazione al posto del questionario", body: "Iki, la mascotte, fa una domanda alla volta. Si risponde scegliendo tra le opzioni o con parole proprie: le risposte libere vengono interpretate da un modello linguistico.", image: "/projects/ikigai/chat.webp", mediaLabel: "Chat · Iki" },
        { h: "Quattro cristalli al posto dei quattro cerchi", body: "Passioni, talenti, lavoro e bisogni del mondo diventano cristalli sospesi in un vuoto cosmico. Quando sono allineati formano il cristallo centrale; un frammento staccato mostra subito cosa manca.", image: "/projects/ikigai/cristalli.webp", mediaLabel: "3D · equilibrio" },
        { h: "Dal vuoto all'azione", body: "Per ogni vuoto Iki propone una missione concreta. Missione dopo missione il cristallo si completa e la mappa diventa un percorso da seguire.", image: "/projects/ikigai/missione.webp", mediaLabel: "Missioni · percorso" },
        { h: "Dalla pre-registrazione all'apertura", body: "Prima dell'apertura una pagina dedicata e una serie di contenuti social con Sir Maybe e Iki hanno raccolto le pre-registrazioni, per misurare l'interesse reale. Poi l'app è stata aperta a tutti, gratis e senza account: per entrare basta una parola d'accesso pubblicata nei commenti dei post, che porta le persone dai social all'app e tiene sotto controllo i costi insieme a un limite d'uso giornaliero.", image: "/projects/ikigai/completo.webp", mediaLabel: "Lancio · apertura" },
        { h: "Nato per il telefono", body: "Pagina e app sono pensate per il telefono: il pulsante per provarla nella prima schermata, cristalli 3D e Iki che rispondono al tocco.", image: "/projects/ikigai/mobile.webp", mediaLabel: "Telefono · app" },
      ], results: ["App aperta con parola d'accesso", "Mascotte con quattro espressioni", "Cristalli 3D in three.js", "Risposte libere interpretate da Claude", "Pagina di lancio, dalle iscrizioni alla prova libera", "Contenuti social con Sir Maybe e Iki"],
    },
    en: {
      tag: "Product · Live", shortTitle: "Ikigai Map", title: "Ikigai Map: a conversation that becomes a map",
      client: "Own product", place: "Live · free, with an access word",
      stack: "HTML · JavaScript · three.js · Claude API · Netlify", role: "Concept, UX, visual direction, mascot and development",
      intro: "An ikigai test shaped as a chat: Iki asks eight questions, the answers light up four 3D crystals and whatever stays detached becomes a concrete mission.",
      cardText: "Eight chat questions, four 3D crystals and missions to fill what is missing.", facts: ["8 chat questions", "4 3D crystals", "Missions with Iki"],
      sections: [
        { h: "Not a questionnaire, but a conversation", body: "Iki, the mascot, asks one question at a time. People answer by picking an option or in their own words; free answers are interpreted by a language model.", image: "/projects/ikigai/chat.webp", mediaLabel: "Chat · Iki" },
        { h: "Four crystals instead of four circles", body: "Passions, skills, work and the world's needs become crystals floating in a cosmic void. Aligned, they form the central crystal; a detached shard shows immediately what is missing.", image: "/projects/ikigai/cristalli.webp", mediaLabel: "3D · balance" },
        { h: "From gap to action", body: "For each gap Iki suggests a concrete mission. Mission after mission the crystal comes together: the map becomes a path, not just a result.", image: "/projects/ikigai/missione.webp", mediaLabel: "Missions · path" },
        { h: "From pre-registration to launch", body: "Before launch, a dedicated landing page and a social series with Sir Maybe and Iki collected pre-registrations to measure real interest. Then the app opened to everyone, free and without an account: a single access word posted in the comments brings people from social media to the app and, together with a daily usage limit, keeps costs under control.", image: "/projects/ikigai/completo.webp", mediaLabel: "Launch · open" },
        { h: "Made for the phone", body: "Landing page and app are designed for smartphones: the try-it button on the first screen, 3D crystals and Iki responding to touch.", image: "/projects/ikigai/mobile.webp", mediaLabel: "Mobile · app" },
      ], results: ["App open with an access word", "Mascot with four expressions", "3D crystals in three.js", "Free answers interpreted by Claude", "Launch page, from sign-ups to open access", "Social content with Sir Maybe and Iki"],
    },
  },
];

export function getCaseStudy(slug) { return caseStudies.find((project) => project.slug === slug); }
export function localizeCaseStudy(project, lang = "it") {
  if (!project) return null;
  const locale = project[lang] || project.it;
  const { it, en, ...shared } = project;
  return { ...shared, ...locale };
}
export function getStatus(project, lang = "it") {
  const status = statusConfig[project.status] || statusConfig.idea;
  return { ...status, label: status[lang] || status.it };
}
