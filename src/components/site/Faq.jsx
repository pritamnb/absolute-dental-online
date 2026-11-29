import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { Reveal, MaskLines } from "./Reveal";

export const faqs = [
  ["How do I book a consultation?", "Pay ₹199 in the booking section, choose a topic and preferred time, then send the request on WhatsApp. During clinic hours (10 am–8 pm IST daily), the team replies within 30 minutes to arrange your appointment."],
  ["Can a dentist diagnose everything online?", "No. Many dental concerns require an in-person examination, X-rays or a procedure. A remote discussion may help clarify next steps, but it cannot replace necessary physical care."],
  ["Is this an emergency dental service?", "No. Seek immediate local care for serious symptoms such as rapidly worsening facial swelling, breathing or swallowing problems, severe injury or uncontrolled bleeding."],
  ["Will consultations be in Hindi or English?", "English is available. Ask on WhatsApp if you would prefer to speak in Hindi or Marathi."],
  ["Is Dr. Prachi registered in the UK?", "Dr. Prachi holds a Bachelor of Dental Surgery (BDS) from Pravara Institute of Medical Sciences, Loni, and practises for patients in India. She is also on the UK Overseas Registration Examination (ORE) candidate pathway — this is not registration as a UK dentist."],
  ["Where is the dentist based?", "Dr. Prachi provides online consultations from India. Appointment times are in Indian Standard Time (IST)."],
  ["Are the Google reviews for this online service?", "No. The reviews are for her in-person practice, Absolute Dental Care in Trimbakeshwar, Nashik."],
  ["How much will an appointment cost?", "An online consultation costs ₹199."],
  ["How do I ask about rescheduling or a refund?", "Message the clinic on WhatsApp with your appointment details and payment reference so the team can review your request."],
  ["Do I need photos or an X-ray for the call?", "Both are optional. The photo and X-ray guide in the booking section shows how to take a clear picture. If you already have an X-ray or report, keep it handy. Dr Prachi will explain how to share it if needed."],
];

export const Faq = () => (
  <section id="faqs" className="py-24 sm:py-32 bg-[#F2F6F3]" data-testid="faq-section">
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4">
        <Reveal><div className="eyebrow mb-6">Good to know</div></Reveal>
        <h2 className="font-serif-d text-4xl sm:text-5xl tracking-tight leading-[1.05] text-[#112F2A]">
          <MaskLines inView lines={["Your questions,", <em key="e" className="text-[#164039]">answered.</em>]} />
        </h2>
        <Reveal delay={0.1}><p className="mt-5 text-[#43615B]">Everything you need to know about online consultations.</p></Reveal>
      </div>
      <Reveal className="lg:col-span-7 lg:col-start-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`f${i}`} className="border-[#164039]/15" data-testid={`faq-item-${i}`}>
              <AccordionTrigger className="font-serif-d text-lg sm:text-xl text-left text-[#112F2A] py-6 hover:no-underline hover:text-[#164039]" data-testid={`faq-trigger-${i}`}>{q}</AccordionTrigger>
              <AccordionContent className="text-[#43615B] text-base leading-relaxed pr-6">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
