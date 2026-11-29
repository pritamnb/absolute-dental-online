import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";
import { Reveal, MaskLines, ease } from "./Reveal";

const quotes = [
  ["I had a root canal done… and it was a painless and successful procedure.", "Excerpt from a public Google review · In-person clinic"],
  ["The clinic is also incredibly clean and hygienic.", "Excerpt from a public Google review · In-person clinic"],
  ["Patients frequently appreciate the time taken to explain treatment and help them feel comfortable.", "Summary of Google review themes · In-person clinic"],
];

export const Reviews = () => (
  <section id="reviews" className="relative py-24 sm:py-32 bg-[#0E2924] text-[#FAF9F5] overflow-hidden" data-testid="reviews-section">
    <div className="pointer-events-none absolute -left-40 top-0 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(201,139,59,0.16),transparent_65%)]" />
    <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8">
      <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
        <div className="lg:col-span-7">
          <Reveal><div className="eyebrow light mb-6">Her track record, in patients' words</div></Reveal>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04]">
            <MaskLines inView lines={["Care that", <em key="e" className="text-[#E6C38F]">patients remember.</em>]} />
          </h2>
          <Reveal delay={0.1}><p className="mt-6 max-w-xl text-[#C9D6D1] leading-relaxed">Feedback from Dr. Prachi's previous <strong className="text-white">in-person dental clinic, Absolute Dental Care, Trimbakeshwar</strong>. These are not reviews of the proposed online consultation service.</p></Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9 rounded-[28px] border border-white/15 bg-white/5 backdrop-blur-xl p-7" data-testid="rating-panel">
          <div className="flex gap-1 text-[#E6B36E]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-5 h-5 fill-current" />)}</div>
          <div className="font-serif-d text-7xl leading-none mt-4" data-testid="rating-value">5.0<span className="text-xl text-[#9FB3AC] font-sans"> / 5</span></div>
          <p className="text-xs text-[#C9D6D1] mt-3">Google Maps · 43 reviews at the time checked in November 2026</p>
          <a href="https://share.google/rtrzV4gHhqDq3qoxO" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E6C38F] link-u pb-1" data-testid="rating-google-link">See original Google listing <ArrowUpRight className="w-4 h-4" /></a>
        </Reveal>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {quotes.map(([q, s], i) => (
          <motion.article key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay: i * 0.1, ease }} whileHover={{ y: -8 }} className={`rounded-[28px] p-8 flex flex-col min-h-[280px] ${i === 1 ? "bg-[#C98B3B] text-[#0E2924]" : "bg-[#164039]"}`} data-testid={`review-card-${i}`}>
            <span className="font-serif-d text-6xl leading-none h-12 opacity-70">“</span>
            <p className="font-serif-d text-2xl leading-snug mt-2 mb-8">{q}</p>
            <p className={`mt-auto text-xs ${i === 1 ? "text-[#3A2A14]" : "text-[#B9CBC4]"}`}>{s}</p>
          </motion.article>
        ))}
      </div>
      <p className="mt-8 text-xs text-[#9FB3AC] max-w-3xl leading-relaxed">Patient experiences are personal and do not guarantee similar outcomes. Review excerpts are attributed to the public listing without invented reviewer names.</p>
    </div>
  </section>
);
