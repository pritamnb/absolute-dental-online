import { motion } from "framer-motion";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";

const Card = ({ className = "", children, delay = 0, testId }) => (
  <Reveal delay={delay} className={className}>
    <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 220, damping: 20 }} className="group relative h-full rounded-[28px] overflow-hidden border border-[#E2EAE5]" data-testid={testId}>
      {children}
    </motion.article>
  </Reveal>
);

const Tag = ({ children, light }) => (
  <span className={`font-mono-d text-[11px] tracking-[0.2em] uppercase ${light ? "text-[#E6C38F]" : "text-[#8D6B2D]"}`}>{children}</span>
);

export const Services = () => (
  <section id="services" className="py-24 sm:py-32" data-testid="services-section">
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
      <div className="grid lg:grid-cols-12 gap-8 mb-14 items-end">
        <div className="lg:col-span-7">
          <Reveal><div className="eyebrow mb-6">What we can help you explore</div></Reveal>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A]">
            <MaskLines inView lines={["Because every smile", <em key="e" className="text-[#164039]">has a different story.</em>]} />
          </h2>
        </div>
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
          <p className="text-base sm:text-lg text-[#43615B] leading-relaxed">Designed for useful guidance, realistic expectations and a clear path to the right care.</p>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:auto-rows-[340px]">
        <Card className="md:col-span-7 md:row-span-1" testId="service-card-concerns">
          <img src="/img/talk.jpg" alt="A dentist talking calmly with a patient" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E2924] via-[#0E2924]/60 to-transparent" />
          <div className="relative h-full min-h-[340px] p-7 sm:p-9 flex flex-col justify-end text-[#FAF9F5]">
            <Tag light>01 · Concerns</Tag>
            <h3 className="font-serif-d text-3xl sm:text-4xl mt-3 mb-3">Understanding dental concerns</h3>
            <p className="max-w-md text-[#DCE6E1] text-sm sm:text-base">Learn what symptoms may mean, what information to prepare and why a hands-on dental check might be necessary.</p>
          </div>
        </Card>

        <Card className="md:col-span-5" delay={0.1} testId="service-card-oral-health">
          <div className="relative h-full min-h-[340px] bg-[#E8EFEA] grid grid-cols-5">
            <div className="col-span-3 p-7 sm:p-8 flex flex-col">
              <Tag>02 · Everyday</Tag>
              <h3 className="font-serif-d text-2xl sm:text-3xl mt-3 mb-3 text-[#112F2A]">Everyday oral health</h3>
              <p className="text-sm text-[#43615B]">Educational guidance on brushing, flossing, gum care and habits that support long-term oral health.</p>
            </div>
            <div className="col-span-2 relative overflow-hidden rounded-l-[999px]">
              <img src="/img/brush.jpg" alt="Bamboo toothbrushes in a cup" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
            </div>
          </div>
        </Card>

        <Card className="md:col-span-5" delay={0.05} testId="service-card-next-visit">
          <div className="relative h-full min-h-[300px] bg-white p-7 sm:p-9 flex flex-col">
            <div className="flex items-start justify-between">
              <Tag>03 · Planning</Tag>
              <span className="grid place-items-center w-11 h-11 rounded-full border border-[#164039]/20 text-[#164039] transition-all duration-500 group-hover:bg-[#164039] group-hover:text-white group-hover:rotate-45"><ArrowUpRight className="w-5 h-5" /></span>
            </div>
            <h3 className="font-serif-d text-2xl sm:text-3xl mt-auto mb-3 text-[#112F2A]">Planning your next visit</h3>
            <p className="text-sm text-[#43615B]">Understand common treatment pathways and questions to ask your local dentist before an in-person appointment.</p>
          </div>
        </Card>

        <Card className="md:col-span-7" delay={0.15} testId="service-card-boundaries">
          <div className="relative h-full min-h-[300px] bg-[#F4EADB] p-7 sm:p-9 flex flex-col">
            <span className="absolute -right-10 -bottom-16 font-serif-d italic text-[16rem] leading-none text-[#C98B3B]/15 select-none">!</span>
            <div className="flex items-center gap-3"><ShieldAlert className="w-5 h-5 text-[#8D6B2D]" /><Tag>Safety first</Tag></div>
            <h3 className="font-serif-d text-2xl sm:text-3xl mt-auto mb-3 text-[#112F2A] max-w-lg">What online guidance is — and isn't.</h3>
            <p className="text-sm sm:text-base text-[#5B4A33] max-w-xl relative">Online information cannot replace an in-person examination. Severe swelling, trauma, uncontrolled bleeding, breathing difficulties or other urgent symptoms require immediate local medical or dental care.</p>
          </div>
        </Card>
      </div>
    </div>
  </section>
);
