import { ConsultationCheckout } from "./ConsultationCheckout";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";
import { waLink } from "./contact";

const topics = ["General dental question", "Everyday oral hygiene", "Gum-care education", "Understanding treatment options"];
// Each 30-minute start interval includes a 20-minute call and 10 minutes for notes.
const starts = Array.from({ length: 20 }, (_, index) => {
  const hour = 10 + Math.floor(index / 2);
  return String(hour).padStart(2, "0") + (index % 2 ? ":30" : ":00");
}).filter(time => !time.startsWith("13:"));

export const Booking = () => {
  const [topic, setTopic] = useState(topics[0]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const futureStarts = starts.filter(time => Date.parse(date + "T" + time + ":00+05:30") > Date.now());
  const validTime = futureStarts.includes(slot);
  const [payment, setPayment] = useState(null);
  const message = `Hello Dr. Prachi, I'd like to book an online consultation about: ${topic}. Preferred WhatsApp video call: ${date} at ${slot} IST. Payment reference: ${payment?.payment_id}.`;

  return (
    <section id="booking" className="py-24 sm:py-32" data-testid="booking-section">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5">
          <Reveal><div className="eyebrow mb-6">Book a consultation</div></Reveal>
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A]">
            <MaskLines inView lines={["Book your", <em key="e" className="text-[#164039]">consultation.</em>]} />
          </h2>
          <Reveal delay={0.1} className="mt-6 space-y-4 text-[#43615B] leading-relaxed">
            <p>Pay ₹199, choose a preferred date and time, then send your request. During consultation hours, the clinic replies on WhatsApp within 30 minutes to arrange your appointment.</p>
            <p>Consultation hours are 10 AM–8 PM IST every day. Dr Prachi will video-call you on WhatsApp at your confirmed time.</p>
            <p>Need an earlier call? <a href={waLink("Hello, is an earlier dental consultation available?")} className="font-semibold text-[#164039] underline underline-offset-4">Ask Dr Prachi on WhatsApp</a>. Depending on your concern and her availability, she may be able to call sooner.</p>
          </Reveal>
          <details id="photo-guide" className="mt-6 scroll-mt-24 rounded-2xl border border-[#CEDDD5] bg-[#F2F6F3] px-5 text-[#183933]">
            <summary className="cursor-pointer py-5 font-semibold">Prepare for your call · Photo &amp; X-ray guide</summary>
            <div className="border-t border-[#CEDDD5] py-5 text-sm leading-relaxed">
              <p>You can book with just your phone. If there’s something you’d like to show Dr Prachi, choose the view that shows it best.</p>
              <dl className="mt-4 space-y-3">
                <div><dt className="font-semibold">Front teeth or smile</dt><dd>Face a window, hold the phone at mouth level and smile naturally. For a bite question, take another photo with your teeth gently together.</dd></div>
                <div><dt className="font-semibold">Left or right side</dt><dd>Turn slightly and gently draw your cheek aside if comfortable. Tap the tooth or gum on your screen to focus.</dd></div>
                <div><dt className="font-semibold">Upper or lower teeth</dt><dd>Open only as far as feels comfortable. Angle the camera up for upper teeth or down for lower teeth. Skip any view that hurts.</dd></div>
                <div><dt className="font-semibold">Already have a dental X-ray?</dt><dd>Keep the original image or PDF handy, with its date and any report. There’s no need to get a new X-ray for this call.</dd></div>
              </dl>
              <p className="mt-4">Check that the area is sharp and well lit. Keep photos on your phone until Dr Prachi tells you how to share them during your consultation.</p>
            </div>
          </details>
          <Reveal delay={0.15} className="mt-8 rounded-2xl bg-[#F4EADB] border border-[#E6D3B5] px-5 py-4 text-sm text-[#6B4F28]"><strong>Dental emergency?</strong> Severe swelling, trauma, uncontrolled bleeding or difficulty breathing needs immediate local care — please don't wait for an online appointment.</Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[32px] bg-white border border-[#E2EAE5] p-6 sm:p-10 shadow-[0_40px_80px_-40px_rgba(14,41,36,0.35)]" data-testid="booking-panel">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-d text-2xl sm:text-3xl text-[#112F2A]">Request an appointment</h3>
              <span className="font-mono-d text-[10px] tracking-widest bg-[#E8EFEA] text-[#164039] rounded-full px-2.5 py-1">ONLINE</span>
            </div>
            <p className="text-sm text-[#5A746F] mt-2">₹199 · 20-minute WhatsApp video consultation</p>

            {!payment ? <ConsultationCheckout onVerified={setPayment} /> : <>
            <p className="mt-4 text-sm">{payment.test_mode ? "Test payment verified. Appointment requests are available with live payments." : "Payment verified."}</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-6">
              <label className="text-sm font-semibold">Preferred date
                <input type="date" min={today} value={date} onChange={event => { setDate(event.target.value); setSlot(""); }} className="block w-full border rounded-xl p-3 mt-2" />
              </label>
              <label className="text-sm font-semibold">Preferred start (IST)
                <select disabled={!futureStarts.length} value={validTime ? slot : ""} onChange={event => setSlot(event.target.value)} className="block w-full border rounded-xl p-3 mt-2">
                  <option value="">{date && !futureStarts.length ? "Choose a later date" : "Choose a time"}</option>
                  {futureStarts.map(time => <option key={time}>{time}</option>)}
                </select>
              </label>
            </div>
            <p className="mt-8 mb-3 text-sm font-semibold text-[#183933]">What would you like guidance about?</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Topics">
              {topics.map((t) => (
                <motion.button whileTap={{ scale: 0.95 }} key={t} type="button" onClick={() => setTopic(t)} aria-pressed={topic === t} data-testid={`booking-topic-${topics.indexOf(t)}`} className={`rounded-full px-4 py-2.5 text-sm border transition-colors duration-300 ${topic === t ? "bg-[#164039] text-white border-[#164039]" : "border-[#D7E4DC] text-[#43615B] hover:border-[#164039]"}`}>{t}</motion.button>
              ))}
            </div>

            {!payment.test_mode && validTime && <a href={waLink(message)} target="_blank" rel="noopener noreferrer" data-testid="booking-whatsapp-button" className="group mt-8 w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#164039] text-white py-4 font-semibold hover:bg-[#0E2924] transition-colors duration-300">
              Send request on WhatsApp <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
            </a>}
            {!payment.test_mode && <p className="mt-5 text-xs text-[#6E8782]" data-testid="booking-note">Select a future date and time to send your request on WhatsApp. Please keep detailed health information for the consultation itself.</p>}
            </>}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
