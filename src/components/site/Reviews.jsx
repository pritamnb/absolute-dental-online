import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";

const googleListing = "https://share.google/rtrzV4gHhqDq3qoxO";
const feedback = [
  { text: "I had a root canal done… and it was a painless and successful procedure.", source: "Google review excerpt", href: googleListing },
  { text: "The clinic is also incredibly clean and hygienic.", source: "Google review excerpt", href: googleListing },
  { text: "Patients frequently appreciate the time taken to explain treatment and help them feel comfortable.", source: "Summary of Google review themes", href: googleListing, summary: true },
  { text: "Happy patients frequently mention painless procedures, clear explanations, and a comfortable environment.", source: "tanu · Justdial review · 31 July 2025", href: "https://www.justdial.com/Nashik/Oral-Surgeon-Doctors-in-Trimbakeshwar/nct-10941607" },
];

export const Reviews = () => {
  const [index, setIndex] = useState(0);
  const current = feedback[index];
  const move = (step) => setIndex(i => (i + step + feedback.length) % feedback.length);
  const control = "grid h-11 w-11 place-items-center rounded-full border border-white/40 hover:bg-white/10 focus-visible:outline-2";

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-[#0E2924] py-16 text-[#FAF9F5] sm:py-24" data-testid="reviews-section">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 id="reviews-heading" className="font-serif-d text-4xl tracking-tight sm:text-5xl">Her track record, <em className="text-[#E6C38F]">in patients’ words</em></h2>
          <p className="mt-4 text-[#C9D6D1]">Feedback from in-person visits to Absolute Dental Care, Trimbakeshwar.</p>
          <a href={googleListing} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E6C38F] underline underline-offset-4" data-testid="rating-google-link">
            <Star size={16} aria-hidden="true" /> 5.0/5 from 43 Google reviews <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-1 text-xs text-[#B9CBC4]">Rating recorded in November 2026.</p>
        </div>
        <div role="region" aria-roledescription="carousel" aria-label="Clinic feedback" className="rounded-3xl border border-white/15 bg-[#164039] p-6 sm:p-9">
          <div aria-live="polite" aria-atomic="true" className="min-h-40">
            <p className="font-serif-d text-2xl leading-snug sm:text-3xl">{current.summary ? current.text : `“${current.text}”`}</p>
            <a href={current.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-[#D6E3DD] underline underline-offset-4">{current.source}</a>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
            <span className="text-sm text-[#D6E3DD]">{index + 1} of {feedback.length}</span>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous feedback" className={control} onClick={() => move(-1)}><ArrowLeft size={18} /></button>
              <button type="button" aria-label="Next feedback" className={control} onClick={() => move(1)}><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
