import type { Metadata } from "next";
import BackToTopButton from "@/components/BackToTopButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import IntelligenceHub from "@/components/IntelligenceHub";
import SiteAssistant from "@/components/SiteAssistant";
import WhatsAppButton from "@/components/WhatsAppButton";

const PAGE_URL = "https://www.topimobiliaria.com/regioes";

export const metadata: Metadata = {
  title: "Regiões de Brasília: guias para morar e investir | Top Imobiliária",
  description:
    "Explore os guias das regiões de Brasília: história, qualidade de vida, mobilidade, infraestrutura e mercado imobiliário do Distrito Federal.",
  alternates: { canonical: "/regioes" },
  openGraph: {
    type: "website",
    title: "Regiões de Brasília: guias para morar e investir | Top Imobiliária",
    description:
      "Guias regionais para entender Brasília, comparar bairros e tomar decisões imobiliárias mais bem informadas.",
    url: PAGE_URL,
    locale: "pt_BR",
    siteName: "Top Imobiliária DF",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: "https://www.topimobiliaria.com" },
    { "@type": "ListItem", position: 2, name: "Regiões de Brasília", item: PAGE_URL },
  ],
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Guias das regiões de Brasília",
  description:
    "Hub de Inteligência de Brasília com guias regionais da Top Imobiliária.",
  url: PAGE_URL,
  isPartOf: { "@type": "WebSite", name: "Top Imobiliária DF", url: "https://www.topimobiliaria.com" },
};

export default function RegionsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="regions-index-hero">
          <div className="regions-index-hero-inner">
            <p className="regions-index-kicker">Hub de Inteligência de Brasília</p>
            <h1>Guias das regiões de Brasília</h1>
            <p>
              Entenda história, infraestrutura, mobilidade, qualidade de vida e mercado
              imobiliário das principais regiões administrativas do Distrito Federal.
            </p>
          </div>
        </section>
        <IntelligenceHub />
      </main>
      <Footer />
      <BackToTopButton />
      <WhatsAppButton />
      <SiteAssistant />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
    </>
  );
}
