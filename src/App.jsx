import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { HowItWorks } from "@/components/site/HowItWorks";
import { About } from "@/components/site/About";
import { Reviews } from "@/components/site/Reviews";
import { Booking } from "@/components/site/Booking";
import { Faq } from "@/components/site/Faq";
import { FinalCta, Footer } from "@/components/site/Footer";
import { Signup } from "@/components/site/Signup";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/components/site/contact";

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, anchors: { offset: -80 } });
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  return (
    <div className="grain overflow-x-clip" data-testid="landing-root">
      <div className="bg-[#164039] text-[#E8EFEA] text-center text-xs tracking-wide py-2.5 px-4" data-testid="preview-banner">
        <strong className="text-[#F0D3A4] font-semibold">Now booking</strong> · Online dental consultations with Dr. Prachi Laddha, BDS · WhatsApp {WHATSAPP_DISPLAY}
      </div>
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Services />
        <HowItWorks />
        <About />
        <Reviews />
        <Booking />
        <Faq />
        <Signup />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
