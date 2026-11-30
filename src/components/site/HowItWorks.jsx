import { ArrowUpRight, CalendarCheck, CreditCard, Video } from "lucide-react";

const steps = [
  [CreditCard, "Pay ₹199", "After payment, tap “Choose my appointment time” to open the calendar."],
  [CalendarCheck, "Choose your time", "Pick a date and time. Enter your name, email and WhatsApp number, then tap “Confirm”."],
  [Video, "Receive your call", "You’ll get a confirmation email. Dr. Prachi will video call you on WhatsApp at your booked time."],
];

export const HowItWorks = () => (
  <section id="how" aria-labelledby="how-heading" className="mx-auto max-w-[1320px] scroll-mt-24 px-4 py-4 sm:px-8" data-testid="how-section">
    <div className="overflow-hidden rounded-3xl border border-[#CCDAD3] bg-[#F2F6F3] lg:grid lg:grid-cols-[minmax(240px,1fr)_2.8fr]">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#164039] px-5 py-4 text-white sm:px-7 lg:flex-col lg:items-start lg:justify-center lg:py-6">
        <h2 id="how-heading" className="font-serif-d text-3xl leading-tight tracking-tight sm:text-4xl">
          How your <em className="text-[#F0D3A4]">consultation works</em>
        </h2>
        <a href="#booking" className="inline-flex min-h-10 items-center gap-2 font-semibold underline decoration-[#C98B3B] underline-offset-4">
          Book a consultation <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <ol className="grid gap-0 px-5 py-4 sm:grid-cols-3 sm:px-7 sm:py-6 lg:items-start lg:self-center">
        {steps.map(([Icon, title, description], i) => (
          <li key={title} className="relative grid grid-cols-[36px_1fr] gap-x-3 pb-4 last:pb-0 sm:block sm:pb-0 sm:pr-4 last:pr-0" data-testid={`how-step-0${i + 1}`}>
            {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-8 border-l border-[#C6AA77] sm:bottom-auto sm:left-9 sm:right-0 sm:top-[17px] sm:border-l-0 sm:border-t" />}
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-[#C7D8CD] bg-white text-[#164039]"><Icon size={18} aria-hidden="true" /></span>
            <div className="sm:mt-3">
              <h3 className="font-semibold text-[#112F2A]">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-[#43615B]">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
