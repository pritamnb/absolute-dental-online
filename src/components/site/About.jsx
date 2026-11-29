import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Check, Instagram, Youtube } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";

const bio = [
  "Bachelor of Dental Surgery (BDS), Rural Dental College, Pravara Institute of Medical Sciences, Loni (2020)",
  "More than 5 years of hands-on clinical experience",
  "Practised at Absolute Dental Care, Trimbakeshwar, Maharashtra",
  "Online consultations from India, on Indian Standard Time",
];

export const About = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <section id="about" ref={ref} className="py-24 sm:py-32" data-testid="about-section">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14 items-center">
        <Reveal className="lg:col-span-5 relative">
          <div className="arch relative overflow-hidden h-[460px] sm:h-[600px] bg-[#164039]" data-testid="about-portrait-frame">
            <motion.img style={{ y }} src="/img/clinic.jpg" alt="A calm, modern dental treatment room" className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#164039]/30 to-[#0E2924]/90" />
            <span className="absolute inset-0 grid place-items-center font-serif-d italic text-[14rem] sm:text-[18rem] leading-none text-[#FAF9F5]/85">P</span>
            <span className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[#FAF9F5]/95 px-4 py-3 text-xs text-[#43615B]">Dr. Prachi Laddha, BDS</span>
          </div>
          <div className="hidden sm:block absolute -right-6 top-14 rounded-2xl bg-[#C98B3B] text-[#0E2924] px-5 py-4 rotate-3 shadow-xl">
            <div className="font-serif-d text-4xl leading-none">5+</div>
            <div className="font-mono-d text-[10px] tracking-widest mt-1">YEARS OF CARE</div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal><div className="eyebrow mb-6">Your dentist, your conversation</div></Reveal>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A] mb-8">
            <MaskLines inView lines={["Meet", <em key="e" className="text-[#164039]">Dr. Prachi Laddha.</em>]} />
          </h2>
          <Reveal delay={0.1} className="space-y-5 text-[#43615B] text-base leading-relaxed">
            <p>Prachi is an Indian-qualified dentist with more than five years of hands-on clinical experience. She previously ran <strong className="text-[#164039]">Absolute Dental Care in Trimbakeshwar, Nashik</strong>, caring for patients with everyday dental concerns and treatment needs.</p>
            <p>Her documented clinical experience includes oral examinations and treatment planning, restorative dentistry, root canal treatment, periodontal care, crowns, bridges and preventive oral-health guidance. The online service focuses on consultations, second opinions, preventive guidance and helping you plan any in-person treatment.</p>
          </Reveal>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3" data-testid="about-bio-list">
            {bio.map((b, i) => (
              <Reveal key={b} delay={0.05 * i} className="flex gap-3 rounded-2xl bg-[#E8EFEA] p-4 text-sm text-[#183933]">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#C98B3B]" />{b}
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 border-l-2 border-[#C98B3B] pl-5 text-sm text-[#43615B] leading-relaxed" data-testid="about-registration-note">
            <strong className="text-[#164039]">Qualification:</strong> Bachelor of Dental Surgery, Pravara Institute of Medical Sciences (Deemed to be University), Loni, Maharashtra. Dr. Prachi is also on the UK Overseas Registration Examination (ORE) candidate pathway; this is not UK General Dental Council registration.
          </Reveal>
          <Reveal className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-[#164039]">
            <a href="https://www.instagram.com/absolutedentalcare2021/" target="_blank" rel="noopener noreferrer" className="link-u pb-1 inline-flex items-center gap-2" data-testid="about-instagram-link"><Instagram className="w-4 h-4" />Explore Prachi's clinical work</a>
            <a href="https://www.youtube.com/@dr.prachiladdha" target="_blank" rel="noopener noreferrer" className="link-u pb-1 inline-flex items-center gap-2" data-testid="about-youtube-link"><Youtube className="w-4 h-4" />Watch dental education videos</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
