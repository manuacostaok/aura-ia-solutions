import AuroraBackground from "@/components/AuroraBackground";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IdeaCTA from "@/components/IdeaCTA";
import Nav from "@/components/Nav";
import ProcessSection from "@/components/ProcessSection";
import Products from "@/components/Products";
import PromiseStrip from "@/components/PromiseStrip";
import Services from "@/components/Services";
import Spotlight from "@/components/Spotlight";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import WhyUs from "@/components/WhyUs";
import Works from "@/components/Works";

export default function Home() {
  return (
    <>
      <AuroraBackground />
      <Spotlight />
      <Nav />
      <main className="relative">
        <Hero />
        <PromiseStrip />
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
