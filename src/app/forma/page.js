import FormaLanding from "./_landing";

export const metadata = {
  title: "FORMA: entra nella beta | David Cappelletto",
  description:
    "La scheda della palestra sul telefono: circuiti guidati, 60 esercizi illustrati e calendario delle sessioni, senza account. Lascia la tua email per entrare nella beta di FORMA.",
  alternates: { canonical: "/forma" },
  openGraph: {
    title: "FORMA: la scheda della palestra, sul telefono",
    description: "Circuiti guidati, 60 esercizi illustrati e calendario. Entra nella beta.",
    url: "https://davidcappelletto.it/forma",
    siteName: "David Cappelletto",
    locale: "it_IT",
    type: "website",
    images: [{ url: "/projects/forma-app/card.webp", width: 1600, height: 1000, alt: "FORMA Allenamento" }],
  },
  twitter: { card: "summary_large_image", title: "FORMA: entra nella beta", images: ["/projects/forma-app/card.webp"] },
};

export default function Page() {
  return <FormaLanding />;
}
