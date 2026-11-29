import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star } from "lucide-react";

const googleListing = "https://share.google/rtrzV4gHhqDq3qoxO";
const feedback = [
  { text: "I had a root canal done… and it was a painless and successful procedure.", source: "Google review excerpt", href: googleListing },
  { text: "The clinic is also incredibly clean and hygienic.", source: "Google review excerpt", href: googleListing },
  { text: "Patients frequently appreciate the time taken to explain treatment and help them feel comfortable.", source: "Summary of Google review themes", href: googleListing, summary: true },
  { text: "Happy patients frequently mention painless procedures, clear explanations, and a comfortable environment.", source: "tanu · Justdial review · 31 July 2025", href: "https://www.justdial.com/Nashik/Oral-Surgeon-Doctors-in-Trimbakeshwar/nct-10941607" },
];

export const Reviews = () => {
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState(null);
  const [reduced, setReduced] = useState(true);
  const [hovered, setHovered] = useState(false);
  const progress = useRef(null);
  const elapsedMs = useRef(0);
  useEffect(() => { elapsedMs.current = 0; }, [index]);
  const playing = rotation ?? !reduced;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const bar = progress.current;
    bar.style.transform = `scaleX(${elapsedMs.current / 8000})`;
    if (!playing || hovered) return;
    let last = performance.now();
    let frame;
    const tick = now => {
      elapsedMs.current += now - last;
      last = now;
      if (elapsedMs.current >= 8000) {
        setIndex(i => (i + 1) % feedback.length);
        return;
      }
      bar.style.transform = `scaleX(${elapsedMs.current / 8000})`;
      frame = requestAnimationFrame(tick);
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playing, hovered, index]);
  const move = (step) => setIndex(i => (i + step + feedback.length) % feedback.length);
  const control = "grid h-11 w-11 place-items-center rounded-full border border-white/40 hover:bg-white/10 focus-visible:outline-2";

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-[#0E2924] py-16 text-[#FAF9F5] sm:py-24" data-testid="reviews-section">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div>
          <h2 id="reviews-heading" className="font-serif-d text-4xl tracking-tight sm:text-5xl">Her track record, <em className="text-[#E6C38F]">in patients’ words</em></h2>
          <p className="mt-4 text-[#C9D6D1]">Feedback from in-person visits to Absolute Dental Care, Trimbakeshwar.</p>
          <a href={googleListing} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E6C38F] underline underline-offset-4" data-testid="rating-google-link">
            <Star size={16} aria-hidden="true" /> 5.0/5 from 43 Google reviews <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-1 text-xs text-[#B9CBC4]">Rating recorded in November 2026.</p>
        </div>
        <div role="region" aria-roledescription="carousel" aria-label="Clinic feedback" className="mt-8"
          onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
          onFocusCapture={event => { if (event.target.matches(":focus-visible")) setRotation(false); }}>
          <div key={index} aria-live={playing ? "off" : "polite"} className="review-slide grid gap-5 md:grid-cols-3">
            {[0, 1, 2].map(offset => {
              const item = feedback[(index + offset) % feedback.length];
              return (
                <article key={offset} className={`flex-col justify-between rounded-[28px] p-7 sm:p-8 min-h-[240px] ${offset ? "hidden md:flex" : "flex"} ${offset === 1 ? "bg-[#C98B3B] text-[#0E2924]" : "bg-[#164039]"}`}>
                  <p className="font-serif-d text-2xl leading-snug">{item.summary ? item.text : `“${item.text}”`}</p>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-6 text-sm underline underline-offset-4">{item.source}</a>
                </article>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
            <span className="text-sm text-[#D6E3DD]">{index + 1} of {feedback.length}</span>
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="review-clock h-0.5 w-12 overflow-hidden rounded bg-white/25 sm:w-20"><span ref={progress} className="block h-full origin-left scale-x-0 bg-[#E6B36E]" /></span>
              <button type="button" aria-label={playing ? "Pause reviews" : "Play reviews"} className={control} onClick={() => setRotation(!playing)}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <button type="button" aria-label="Previous feedback" className={control} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
              <button type="button" aria-label="Next feedback" className={control} onClick={() => move(1)}><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
