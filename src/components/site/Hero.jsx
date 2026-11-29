import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { MaskLines, ease } from "./Reveal";
import { HeroVisual } from "./HeroVisual";

const trust = ["5+ years clinical experience", "Formerly at Absolute Dental Care"];

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} className="relative pt-14 sm:pt-20 pb-20 lg:pb-28" data-testid="hero-section">
      <div className="pointer-events-none absolute -top-40 right-[-10%] w-[720px] h-[720px] rounded-full bg-[radial-gradient(circle,rgba(201,139,59,0.18),transparent_65%)]" />
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        <motion.div style={{ y: textY }} className="lg:col-span-7 relative z-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="eyebrow mb-8">Dr. Prachi Laddha, BDS · India</motion.div>
          <h1 className="font-serif-d text-[#112F2A] tracking-[-0.035em] leading-[0.98] text-[13vw] sm:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]" data-testid="hero-headline">
            <MaskLines delay={0.25} lines={["A healthier", "smile starts", <span key="c" className="italic text-[#164039]">with a <span className="text-[#C98B3B]">conversation.</span></span>]} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease }} className="mt-9 max-w-xl text-base sm:text-lg leading-relaxed text-[#38534E]" data-testid="hero-intro">
            Talk through your dental concern with Dr Prachi Laddha, BDS, in a 20-minute WhatsApp video call. Consultations are available daily, 10 am–8 pm IST.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.05, ease }} className="mt-10 flex flex-wrap gap-3">
            <a href="#booking" data-testid="hero-cta-booking" className="group inline-flex items-center gap-3 rounded-full bg-[#164039] text-[#FAF9F5] pl-7 pr-2 py-2 font-semibold hover:bg-[#0E2924] transition-colors duration-300">
              Book a consultation · ₹199
              <span className="grid place-items-center w-10 h-10 rounded-full bg-[#C98B3B] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="w-5 h-5" /></span>
            </a>
            <a href="#how" data-testid="hero-cta-how" className="inline-flex items-center rounded-full border border-[#164039]/25 px-7 py-4 font-semibold text-[#164039] hover:bg-[#164039] hover:text-[#FAF9F5] transition-colors duration-300">See how it works</a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }} className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#43615B]" data-testid="hero-trust">
            {trust.map((t) => (<li key={t} className="flex items-center gap-2"><Sparkles className="w-3.5 h-3.5 text-[#C98B3B]" />{t}</li>))}
            <li><a href="https://dciindia.gov.in/DentistDetails.aspx" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Verify registration A-42176</a></li>
          </motion.ul>
        </motion.div>
        <div className="lg:col-span-5"><HeroVisual progress={scrollYProgress} /></div>
      </div>
    </section>
  );
};

export const useTilt = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  return { rx, ry, onMove, onLeave };
};
