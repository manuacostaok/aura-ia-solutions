import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Indispensable from "@/components/Indispensable";
import IdeaCTA from "@/components/IdeaCTA";
import Nav from "@/components/Nav";
import OrbitHero from "@/components/OrbitHero";
import ProcessSection from "@/components/ProcessSection";
import Testimonials from "@/components/Testimonials";
import SiteBuilder from "@/components/SiteBuilder";
import Products from "@/components/Products";
import PromiseStrip from "@/components/PromiseStrip";
import Services from "@/components/Services";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import WhyUs from "@/components/WhyUs";
import Works from "@/components/Works";
import { faqItems } from "@/data/faq";
import { INSTAGRAM_URL, PRICE_FROM, siteConfig, WHATSAPP_NUMBER } from "@/data/site-config";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brand,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon`,
  description: siteConfig.description,
  areaServed: { "@type": "Country", name: "Argentina" },
  priceRange: `Desde ${PRICE_FROM} ARS`,
  sameAs: [INSTAGRAM_URL],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${WHATSAPP_NUMBER}`,
    availableLanguage: "es",
  },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />
      <Nav />
      <main>
        <OrbitHero />
        <PromiseStrip />
        <Indispensable />
        <Works />
        <Services />
        <ProcessSection />
        <SiteBuilder />
        <WhyUs />
        <Testimonials />
        <Products />
        <Faq />
        <IdeaCTA />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
