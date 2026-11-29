import { ConsultationCheckout } from "./ConsultationCheckout";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";
import { waLink, WHATSAPP_DISPLAY } from "./contact";

const topics = ["General dental question", "Everyday oral hygiene", "Gum-care education", "Understanding treatment options"];
const slots = [["Weekday morning", "weekday morning (IST)"], ["Weekday evening", "weekday evening (IST)"], ["Weekend morning", "weekend morning (IST)"], ["Weekend evening", "weekend evening (IST)"]];

export const Booking = () => {
  const [topic, setTopic] = useState(topics[0]);
  const [slot, setSlot] = useState(slots[0][1]);
  const [payment, setPayment] = useState(null);
  const message = `Hello Dr. Prachi, I'd like to book an online consultation about: ${topic}. Preferred time: ${slot}. Payment reference: ${payment?.payment_id}.`;

  return (
    <section id="booking" className="py-24 sm:py-32" data-testid="booking-section">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5">
          <Reveal><div className="eyebrow mb-6">Book a consultation</div></Reveal>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A]">
            <MaskLines inView lines={["Book your", <em key="e" className="text-[#164039]">consultation.</em>]} />
          </h2>
          <Reveal delay={0.1} className="mt-6 space-y-4 text-[#43615B] leading-relaxed">
            <p>Pay ₹199, then choose your preferred time. Dr Prachi’s team confirms the appointment on WhatsApp.</p>
            <p>Consultations are held online by Dr. Prachi from India, with all times in Indian Standard Time (IST). Prefer to message directly? WhatsApp <strong className="text-[#164039]">{WHATSAPP_DISPLAY}</strong>.</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8 rounded-2xl bg-[#F4EADB] border border-[#E6D3B5] px-5 py-4 text-sm text-[#6B4F28]"><strong>Dental emergency?</strong> Severe swelling, trauma, uncontrolled bleeding or difficulty breathing needs immediate local care — please don't wait for an online appointment.</Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[32px] bg-white border border-[#E2EAE5] p-6 sm:p-10 shadow-[0_40px_80px_-40px_rgba(14,41,36,0.35)]" data-testid="booking-panel">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-d text-2xl sm:text-3xl text-[#112F2A]">Request an appointment</h3>
              <span className="font-mono-d text-[10px] tracking-widest bg-[#E8EFEA] text-[#164039] rounded-full px-2.5 py-1">ONLINE</span>
            </div>
            <p className="text-sm text-[#5A746F] mt-2">Consultation fee · ₹199</p>

            {!payment ? <ConsultationCheckout onVerified={setPayment} /> : <>
            <p className="mt-4 text-sm">{payment.test_mode ? "Test payment verified. Appointment requests are available with live payments." : "Payment verified."}</p>
            <p className="mt-8 mb-3 text-sm font-semibold text-[#183933]">What would you like guidance about?</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Topics">
              {topics.map((t) => (
                <motion.button whileTap={{ scale: 0.95 }} key={t} type="button" onClick={() => setTopic(t)} aria-pressed={topic === t} data-testid={`booking-topic-${topics.indexOf(t)}`} className={`rounded-full px-4 py-2.5 text-sm border transition-colors duration-300 ${topic === t ? "bg-[#164039] text-white border-[#164039]" : "border-[#D7E4DC] text-[#43615B] hover:border-[#164039]"}`}>{t}</motion.button>
              ))}
            </div>

            <p className="mt-8 mb-3 text-sm font-semibold text-[#183933]">Preferred time (IST)</p>
            <div className="grid grid-cols-2 gap-2.5" role="group" aria-label="Illustrative appointment times">
              {slots.map(([label, full], i) => (
                <motion.button whileTap={{ scale: 0.96 }} key={full} type="button" onClick={() => setSlot(full)} aria-pressed={slot === full} data-testid={`booking-slot-${i}`} className={`rounded-2xl py-4 text-sm border transition-colors duration-300 ${slot === full ? "bg-[#E8EFEA] border-[#164039] text-[#164039] font-semibold" : "border-[#E2EAE5] text-[#43615B] hover:border-[#164039]/50"}`}>{label}</motion.button>
              ))}
            </div>

            {!payment.test_mode && <a href={waLink(message)} target="_blank" rel="noopener noreferrer" data-testid="booking-whatsapp-button" className="group mt-8 w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#164039] text-white py-4 font-semibold hover:bg-[#0E2924] transition-colors duration-300">
              Send request on WhatsApp <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
            </a>}
            {!payment.test_mode && <p className="mt-5 text-xs text-[#6E8782]" data-testid="booking-note">Opens WhatsApp with your request pre-filled. Please keep detailed health information for the consultation itself.</p>}
            </>}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
