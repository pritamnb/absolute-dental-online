import { ArrowUpRight, ShieldAlert } from "lucide-react";

const concerns = [
  ["Toothache or sensitivity", "Find out how soon to get a sore tooth checked.", "photo-angle-1.webp"],
  ["Bleeding gums", "Get advice on gum care and bleeding when you brush.", "brush.jpg"],
  ["A second opinion", "Talk through a treatment plan or an existing X-ray.", "talk.jpg"],
  ["Your child’s teeth", "Ask about brushing, new teeth or a sore baby tooth.", "gallery/pink-cap.webp"],
];

export const Services = () => (
  <section id="services" aria-labelledby="services-heading" className="py-16 sm:py-20" data-testid="services-section">
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
      <h2 id="services-heading" className="font-serif-d text-4xl sm:text-5xl tracking-tight text-[#112F2A]">
        What’s bothering <em>your teeth or gums?</em>
      </h2>
      <p className="mt-3 text-[#43615B]">Choose a concern to book a consultation.</p>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {concerns.map(([title, description, image]) => (
          <a key={title} href="#booking" aria-label={`Book a consultation: ${title}`} className="group overflow-hidden rounded-2xl border border-[#D7E4DC] bg-white hover:border-[#43615B] focus-visible:outline-2 focus-visible:outline-[#164039]">
            <img src={`/img/${image}`} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover object-center" />
            <div className="p-3 sm:p-5">
              <div className="flex items-start justify-between gap-1">
                <h3 className="text-base font-semibold leading-tight text-[#112F2A]">{title}</h3>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 text-[#43615B]" />
              </div>
              <p className="mt-2 text-sm leading-snug text-[#43615B]">{description}</p>
            </div>
          </a>
        ))}
      </div>
      <p className="mt-5 flex items-start gap-2 text-sm text-[#634D31]"><ShieldAlert size={18} aria-hidden="true" className="shrink-0" />For severe swelling, trauma, uncontrolled bleeding or difficulty breathing, seek immediate local care.</p>
    </div>
  </section>
);
