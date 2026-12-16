import IkigaiLanding from "./_landing";

export const metadata = {
  title: "Mappa Ikigai: provala gratis | David Cappelletto",
  description:
    "Otto domande, quattro cristalli e Iki che ti accompagna: scopri cosa manca nel tuo ikigai. Mappa Ikigai è gratis e non serve un account.",
  alternates: { canonical: "/ikigai" },
  openGraph: {
    title: "Mappa Ikigai: provala gratis",
    description: "Le tue energie vanno nel posto giusto? Scoprilo in chat con Iki, gratis e senza account.",
    url: "https://davidcappelletto.it/ikigai",
    siteName: "David Cappelletto",
    locale: "it_IT",
    type: "website",
    images: [{ url: "/projects/ikigai/cover.webp", width: 1600, height: 1000, alt: "Mappa Ikigai" }],
  },
  twitter: { card: "summary_large_image", title: "Mappa Ikigai: provala gratis", images: ["/projects/ikigai/cover.webp"] },
};

export default function Page() {
  return <IkigaiLanding />;
}
