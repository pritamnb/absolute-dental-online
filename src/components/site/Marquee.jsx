import { ToothMark } from "./Logo";

const items = ["Time, clarity & reassurance", "A conversation before a chair", "Preventive oral-health guidance", "Absolute Dental Care · Trimbakeshwar", "Indian Standard Time", "Every smile has a different story"];

export const Marquee = () => (
  <section className="marquee-wrap relative bg-[#164039] text-[#FAF9F5] py-7 sm:py-9 overflow-hidden -rotate-[1.2deg] scale-[1.03] my-6" data-testid="editorial-marquee">
    <div className="marquee-track">
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-10 pr-10 font-serif-d italic text-3xl sm:text-5xl whitespace-nowrap">
          {t}
          <ToothMark className="w-8 h-8 text-[#C98B3B]" dot="#FAF9F5" />
        </span>
      ))}
    </div>
  </section>
);
