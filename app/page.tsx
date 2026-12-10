import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Indispensable from "@/components/Indispensable";
import IdeaCTA from "@/components/IdeaCTA";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import ProcessSection from "@/components/ProcessSection";
import Products from "@/components/Products";
import PromiseStrip from "@/components/PromiseStrip";
import Services from "@/components/Services";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import WhyUs from "@/components/WhyUs";
import Works from "@/components/Works";
import { INSTAGRAM_URL, siteConfig, WHATSAPP_NUMBER } from "@/data/site-config";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brand,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon`,
  description: siteConfig.description,
  sameAs: [INSTAGRAM_URL],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: `+${WHATSAPP_NUMBER}`,
    availableLanguage: "es",
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Nav />
      <main>
        <Intro />
        <Hero />
        <PromiseStrip />
        <Indispensable />
        <ProcessSection />
        <Services />
        <Works />
        <Products />
        <WhyUs />
        <IdeaCTA />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
