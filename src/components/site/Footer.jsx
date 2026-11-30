import { WHATSAPP_DISPLAY } from "./contact";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { Reveal, MaskLines } from "./Reveal";

export const FinalCta = () => (
  <section className="px-5 sm:px-8 py-20" data-testid="final-cta">
    <Reveal className="relative max-w-[1320px] mx-auto overflow-hidden rounded-[36px] bg-[#164039] text-[#FAF9F5] px-6 sm:px-16 py-20 sm:py-28 text-center">
      <img src="/img/smile2.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(22,64,57,0.4),#164039_75%)]" />
      <div className="relative">
        <div className="eyebrow light mb-6 justify-center">A thoughtful first step</div>
        <h2 className="font-serif-d text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.02] max-w-4xl mx-auto">
          <MaskLines inView lines={["Let's make dental care", <em key="e" className="text-[#E6C38F]">feel less complicated.</em>]} />
        </h2>
        <p className="mt-6 text-[#C9D6D1] max-w-xl mx-auto">Book an online consultation with Dr. Prachi and get clear, honest guidance from the comfort of home.</p>
        <a href="#booking" data-testid="final-cta-button" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#FAF9F5] text-[#164039] pl-7 pr-2 py-2 font-semibold hover:bg-white transition-colors">
          Book a consultation
          <span className="grid place-items-center w-10 h-10 rounded-full bg-[#C98B3B] text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="w-5 h-5" /></span>
        </a>
      </div>
    </Reveal>
  </section>
);

const foot = [["#services", "Guidance"], ["#about", "About Prachi"], ["#reviews", "Previous patient reviews"], ["#faqs", "FAQs"]];

export const Footer = () => (
  <footer className="bg-[#0E2924] text-[#C9D6D1] pt-20 pb-10 overflow-hidden" data-testid="site-footer">
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
      <div className="flex flex-col md:flex-row justify-between gap-10">
        <Logo light testId="footer-logo" />
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {foot.map(([h, l]) => <a key={h} href={h} className="link-u pb-1 hover:text-white" data-testid={`footer-link-${h.slice(1)}`}>{l}</a>)}
          <a href="/patient-policies.html#privacy" className="link-u pb-1">Patient privacy</a>
          <a href="/patient-policies.html#refunds" className="link-u pb-1">Cancellations and refunds</a>
          <a href="https://www.instagram.com/absolutedentalcare2021/" target="_blank" rel="noopener noreferrer" className="link-u pb-1 hover:text-white" data-testid="footer-instagram">Instagram</a>
        </nav>
      </div>
      <p className="font-serif-d italic text-[19vw] lg:text-[15rem] leading-[0.85] tracking-tighter text-[#FAF9F5]/[0.08] mt-14 select-none whitespace-nowrap">absolute dental</p>
      <p className="text-xs leading-relaxed max-w-3xl mt-8 text-[#9FB3AC]" data-testid="footer-disclaimer">
        © {new Date().getFullYear()} Absolute Dental Online · Online dental consultations with Dr. Prachi Laddha, BDS · WhatsApp {WHATSAPP_DISPLAY}. Online consultations provide guidance and do not replace an in-person examination, X-rays or emergency care. For severe swelling, trauma, uncontrolled bleeding or breathing difficulty, seek immediate local care. Reviews shown are from Dr. Prachi's in-person practice, Absolute Dental Care, Trimbakeshwar.
      </p>
    </div>
  </footer>
);
