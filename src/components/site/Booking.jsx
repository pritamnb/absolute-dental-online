import { ConsultationCheckout } from "./ConsultationCheckout";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";
import { waLink } from "./contact";

const topics = ["General dental question", "Everyday oral hygiene", "Gum-care education", "Understanding treatment options"];
// Each 30-minute start interval includes a 20-minute call and 10 minutes for notes.
const starts = Array.from({ length: 20 }, (_, index) => {
  const hour = 10 + Math.floor(index / 2);
  return String(hour).padStart(2, "0") + (index % 2 ? ":30" : ":00");
}).filter(time => !time.startsWith("13:"));

export const Booking = () => {
  const photoDialog = useRef(null);
  const [photo, setPhoto] = useState(null);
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
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A]">
            <MaskLines inView lines={["Book your", <em key="e" className="text-[#164039]">consultation.</em>]} />
          </h2>
          <Reveal delay={0.1} className="mt-6 space-y-4 text-[#43615B] leading-relaxed">
            <p>The clinic replies within 30 minutes during consultation hours (daily, 10 am–8 pm IST).</p>
            <p>Need an earlier call? <a href={waLink("Hello, is an earlier dental consultation available?")} className="font-semibold underline underline-offset-4">Check availability on WhatsApp</a>.</p>
          </Reveal>
          <section aria-labelledby="photo-guide-title" id="photo-guide" className="mt-6 scroll-mt-24 rounded-2xl border border-[#CEDDD5] bg-[#F2F6F3] px-5 text-[#183933]">
            <h3 id="photo-guide-title" className="flex items-center gap-3 py-4 text-lg font-semibold tracking-tight"><Camera aria-hidden="true" size={22} /> Your pre-call photo guide</h3>
            <div className="border-t border-[#CEDDD5] py-4 text-sm">
              <p>Face a window and tap to focus. Choose the angle that shows your concern comfortably.</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Front teeth", "Side teeth", "Lower teeth"].map((view, i) => (
                  <button key={view} type="button" aria-label={`Enlarge ${view.toLowerCase()} example`} aria-haspopup="dialog" onClick={() => {
                    setPhoto({ view, i });
                    photoDialog.current.showModal();
                  }}>
                    <img src={`/img/photo-angle-${i}.webp`} width="400" height="400" loading="lazy" alt={`Example photo of ${view.toLowerCase()}`} className="aspect-square w-full rounded-xl object-cover" />
                    <span className="mt-2 block font-semibold underline underline-offset-2">{view}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
          <dialog ref={photoDialog} aria-labelledby="enlarged-photo-title" className="m-auto w-[min(90vw,32rem)] rounded-2xl bg-[#FAF9F5] p-4 text-[#164039] backdrop:bg-black/65">
            <div className="mb-3 flex items-center justify-between">
              <h3 id="enlarged-photo-title" className="font-semibold">{photo?.view}</h3>
              <form method="dialog"><button className="px-3 py-2 underline">Close</button></form>
            </div>
            {photo && <img src={`/img/photo-angle-${photo.i}.webp`} alt={`Example photo of ${photo.view.toLowerCase()}`} className="mx-auto max-h-[68vh] rounded-xl object-contain w-full" />}
          </dialog>
          <div className="mt-5 text-sm leading-relaxed text-[#183933]">
            <h3 className="font-semibold">Already have a dental X-ray?</h3>
            <p>After booking, attach the image or PDF in the clinic’s WhatsApp chat before your consultation. This is optional.</p>
            <a href={waLink("Hello Dr Prachi, I have booked a consultation and would like to share my existing dental X-ray.")} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold underline underline-offset-4">Send my X-ray on WhatsApp</a>
            <a href="/patient-policies.html#privacy" className="ml-4 text-sm underline">Patient privacy</a>
          </div>
          <Reveal delay={0.15} className="mt-8 rounded-2xl bg-[#F4EADB] border border-[#E6D3B5] px-5 py-4 text-sm text-[#6B4F28]"><strong>Dental emergency?</strong> Severe swelling, trauma, uncontrolled bleeding or difficulty breathing needs immediate local care — please don't wait for an online appointment.</Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[32px] bg-white border border-[#E2EAE5] p-6 sm:p-10 shadow-[0_40px_80px_-40px_rgba(14,41,36,0.35)]" data-testid="booking-panel">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-d text-2xl sm:text-3xl text-[#112F2A]">Request an appointment</h3>
              <span className="font-mono-d text-[10px] tracking-widest bg-[#E8EFEA] text-[#164039] rounded-full px-2.5 py-1">ONLINE</span>
            </div>
            <p className="text-sm text-[#5A746F] mt-2">₹199 · 20-minute WhatsApp video consultation</p>

            {!payment ? <>
              <p className="mt-4 text-sm text-[#43615B]">After payment, choose your preferred date and time here, then send your request on WhatsApp.</p>
              <ConsultationCheckout onVerified={setPayment} />
            </> : <>
            <p role="status" className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#246846]"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path className="payment-check" d="m4 12 5 5L20 6" pathLength="1" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>{payment.test_mode ? "Test payment verified. Appointment requests are available with live payments." : "Payment received"}</p>
            <div className="payment-fields grid sm:grid-cols-2 gap-3 mt-6">
              <label className="text-sm font-semibold">Preferred date
                <input type="date" min={today} value={date} onChange={event => { setDate(event.target.value); setSlot(""); }} className="block w-full border rounded-xl p-3 mt-2" />
              </label>
              <label className="text-sm font-semibold">Preferred time (IST)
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
            {!payment.test_mode && <p className="mt-5 text-xs text-[#6E8782]" data-testid="booking-note">Select a future date and time to send your request on WhatsApp.</p>}
            </>}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
