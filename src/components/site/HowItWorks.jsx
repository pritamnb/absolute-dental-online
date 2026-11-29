import { motion } from "framer-motion";
import { Reveal, MaskLines, ease } from "./Reveal";

const steps = [
  ["01", "Pay for your consultation", "Pay ₹199 to start booking your 20-minute WhatsApp video consultation."],
  ["02", "Confirm on WhatsApp", "Choose a preferred date and time in IST, then send your request on WhatsApp. During clinic hours (10 am–8 pm IST daily), the team replies within 30 minutes to arrange your appointment."],
  ["03", "Receive clear next steps", "Talk it through online and leave with practical guidance — and a clear view of whether you need an in-person visit."],
];

export const HowItWorks = () => (
  <section id="how" className="py-24 sm:py-32 bg-[#F2F6F3]" data-testid="how-section">
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14">
      <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
        <Reveal><div className="eyebrow mb-6">A simple experience</div></Reveal>
        <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A]">
          <MaskLines inView lines={["From wondering", <em key="e" className="text-[#164039]">to understanding.</em>]} />
        </h2>
        <Reveal delay={0.1} className="mt-8 rounded-[28px] bg-[#164039] px-7 py-8 text-[#FAF9F5]">
          <h3 className="font-serif-d text-3xl">Why choose a video call?</h3>
          <ul className="mt-5 space-y-4 text-[#E8EFEA]">
            <li><strong>Speak from home.</strong> Show Dr Prachi what’s bothering you over WhatsApp and ask questions as you go.</li>
            <li><strong>Fit it around your day.</strong> Choose a preferred time between 10 am and 8 pm IST, including weekends.</li>
            <li><strong>Know the fee upfront.</strong> ₹199 covers a 20-minute conversation with Dr Prachi about your next steps.</li>
          </ul>
          <a href="#booking" className="mt-6 inline-block font-semibold text-[#F0D3A4] underline underline-offset-4">Book a video consultation</a>
        </Reveal>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        {steps.map(([n, t, d], i) => (
          <motion.div key={n} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9, delay: i * 0.08, ease }} className="group border-t border-[#164039]/15 py-10 sm:py-14 grid grid-cols-[auto_1fr] gap-6 sm:gap-10" data-testid={`how-step-${n}`}>
            <span className="font-serif-d italic text-6xl sm:text-8xl leading-none text-[#C98B3B]/70 transition-colors duration-500 group-hover:text-[#C98B3B]">{n}</span>
            <div className="pt-2">
              <h3 className="font-serif-d text-2xl sm:text-3xl text-[#112F2A] mb-3 transition-transform duration-500 group-hover:translate-x-2">{t}</h3>
              <p className="text-[#43615B] text-sm sm:text-base leading-relaxed max-w-md">{d}</p>
            </div>
          </motion.div>
        ))}
        <Reveal className="rounded-[24px] bg-[#164039] text-[#E8EFEA] p-7 sm:p-8 text-sm leading-relaxed" data-testid="care-note">
          <strong className="text-[#F0D3A4]">Important:</strong> Online information cannot replace an in-person examination. Severe swelling, trauma, uncontrolled bleeding, breathing difficulties or other urgent symptoms require immediate local medical or dental care.
        </Reveal>
      </div>
    </div>
  </section>
);
