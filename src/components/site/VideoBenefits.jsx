import { useEffect, useRef } from "react";
import { Video, Clock3, CalendarDays, ArrowUpRight } from "lucide-react";

const benefits = [
  [Video, "Speak from home", "Show Dr Prachi what’s bothering you on WhatsApp."],
  [CalendarDays, "Choose a time that fits", "Request a call any day, 10 am–8 pm IST."],
  [Clock3, "Know your next step", "Spend 20 minutes discussing what to do and when to get in-person care."],
];

export const VideoBenefits = () => {
  const section = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("benefit-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.4 });
    section.current.querySelectorAll("h2, li").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
  <section ref={section} id="why-video" aria-labelledby="video-heading" className="bg-[#164039] text-[#FAF9F5]">
    <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_2fr] lg:py-16">
      <div>
        <h2 id="video-heading" className="font-serif-d text-4xl leading-tight sm:text-5xl">Why choose a <em className="relative inline-block whitespace-nowrap text-[#F0D3A4]">video call?<svg aria-hidden="true" viewBox="0 0 180 16" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-2 h-4 w-full"><path className="smile-stroke" d="M3 4 Q90 20 177 3" pathLength="1" fill="none" stroke="#E6B36E" strokeWidth="3" strokeLinecap="round" /></svg></em></h2>
        <a href="#booking" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F0D3A4] px-5 py-3 font-semibold text-[#112F2A]">Book for ₹199 <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
      <ul className="grid gap-5 sm:grid-cols-3">
        {benefits.map(([Icon, title, detail], i) => (
          <li key={title} style={{ "--benefit-delay": `${i * 100}ms` }} className="border-t border-white/25 pt-4">
            <Icon className="mb-3 text-[#F0D3A4]" size={24} aria-hidden="true" />
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#D5E2DC]">{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
};
