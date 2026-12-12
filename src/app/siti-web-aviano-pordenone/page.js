import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const path = "/siti-web-aviano-pordenone";
const title = "Siti web e restyling ad Aviano e Pordenone | David Cappelletto";
const description =
  "David Cappelletto, freelance ad Aviano. Progettazione e restyling di siti web per professionisti e piccole imprese di Pordenone e provincia.";

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: "David Cappelletto",
    locale: "it_IT",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

const services = [
  {
    title: "Un sito nuovo",
    text: "Mettiamo in ordine servizi, contenuti e contatti. Da telefono deve essere chiaro cosa offri, dove lavori e come chiederti un preventivo.",
  },
  {
    title: "Un sito da sistemare",
    text: "Controllo cosa ostacola chi visita il sito: pagine lente, informazioni difficili da trovare o un modulo che complica il contatto. Se basta correggere quello, non serve rifare tutto.",
  },
  {
    title: "Farti trovare in zona",
    text: "Rendo chiare le pagine dei servizi e le zone in cui lavori, allineo le informazioni del sito con la scheda Google e controllo in Search Console quali ricerche iniziano a portare visite.",
  },
];

export default function SitiWebLocaliPage() {
  return (
    <main className={styles.main}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <Link className={styles.brand} href="/">
            <Image src="/logo.png" width={34} height={34} alt="" />
            David Cappelletto
          </Link>
          <Link href="/progetti">Progetti</Link>
        </header>

        <section className={styles.hero} aria-labelledby="titolo">
          <p className={styles.label}>David Cappelletto · Consulente digitale freelance</p>
          <h1 id="titolo">Siti web e restyling ad Aviano e Pordenone</h1>
          <p className={styles.lead}>
            Un sito per far capire cosa fai e rendere facile contattarti. Lavoro da
            Aviano con professionisti e piccole imprese di Pordenone e provincia:
            parli direttamente con me, da quando definiamo il problema a quando
            mettiamo online il sito.
          </p>
          <Link className={styles.cta} href="/#mini-audit">Parliamo del tuo sito</Link>
          <p className={styles.note}>Primo confronto gratuito: 20 minuti, senza impegno.</p>
        </section>

        <section className={styles.section} aria-labelledby="servizi-locali">
          <h2 id="servizi-locali">Non sempre serve rifare il sito</h2>
          <p>Se hai già un sito, parto da quello. Se parti da zero, decidiamo prima cosa deve poter fare chi ci arriva.</p>
          <div className={styles.grid}>
            {services.map(({ title, text }) => (
              <article className={styles.card} key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="esempi">
          <h2 id="esempi">Due progetti, due esigenze diverse</h2>
          <div className={styles.examples}>
            <article className={styles.card}>
              <p className={styles.label}>Provincia di Pordenone · Sito in anteprima</p>
              <h3>Infermiera Althea</h3>
              <p>Ho riprogettato la struttura per distinguere le prestazioni, spiegare dove interviene e far trovare subito form e WhatsApp anche da telefono.</p>
              <Link href="/progetti/infermiera-althea">Vedi il progetto Infermiera Althea <span aria-hidden="true">→</span></Link>
            </article>
            <article className={styles.card}>
              <p className={styles.label}>Torino · Sito online</p>
              <h3>DIAMA Service</h3>
              <p>Ho sviluppato il nuovo sito in collaborazione con il team di progetto e ho mantenuto un percorso dalle vecchie pagine dei prodotti alla richiesta di preventivo.</p>
              <Link href="/progetti/azienda-hvac">Vedi il progetto DIAMA Service <span aria-hidden="true">→</span></Link>
            </article>
          </div>
          <p className={styles.related}>
            Il problema arriva dopo il contatto? <Link href="/progetti/tre-tasti">Tre Tasti</Link> è un esempio di come ho progettato un flusso per gestire le risposte agli appuntamenti.
          </p>
        </section>

        <section className={styles.bottom} aria-labelledby="contatto">
          <h2 id="contatto">Che cosa vorresti rendere più facile per i tuoi clienti?</h2>
          <p>Se hai già un sito, mandami il link. Se non ce l’hai, raccontami cosa fai e come ti contattano oggi.</p>
          <Link className={styles.cta} href="/#contatti">Scrivimi</Link>
        </section>
      </div>
    </main>
  );
}
