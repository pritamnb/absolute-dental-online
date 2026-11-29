import profilePortrait from "../../assets/dr-prachi-portrait.webp";
import { GraduationCap, Stethoscope, Award, Heart, BadgeCheck, Instagram, Linkedin, Youtube } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";

const galleryPhotos = [
  ["clinical-comparison-1", "First smile comparison, before on the left and after on the right"],
  ["clinical-comparison-2", "Second smile comparison, before on the left and after on the right"],
  ["clinic-visit", "A portrait with a patient in the clinic corridor"],
  ["gallery/pink-sari", "A visit with a patient in a pink sari"],
  ["gallery/pink-shirt", "A child sitting cross-legged in the dental chair"],
  ["gallery/green-sari", "A portrait with a patient in a green sari"],
  ["gallery/floral-dress", "A child and her dentist making a heart with their hands"],
  ["gallery/blue-sari", "A patient in a blue sari beside her dentist"],
  ["gallery/pink-cap", "A young visitor in a pink cap giving a thumbs-up"],
  ["gallery/orange-sari", "A seated patient in an orange sari"],
  ["gallery/blue-dress", "A child and her dentist giving a thumbs-up"],
  ["gallery/white-cap", "A patient in a white cap giving a thumbs-up"],
  ["gallery/chairside", "A seated patient with his dentist in black scrubs"],
  ["gallery/grey-shirt", "A smiling child in the dental chair"],
  ["gallery/clinic-portrait", "A patient in glasses beside his dentist"],
  ["gallery/car-vest", "A young patient in a patterned vest in the dental chair"],
  ["gallery/examination", "A chairside examination under the dental light"],
];

function GalleryGrid({ photos }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {photos.map(([file, description]) => (
        <figure key={file} className="relative overflow-hidden rounded-2xl bg-[#E8EFEA]">
          <img src={`/img/${file}.webp`} alt={description} loading="lazy" className="w-full aspect-square object-contain" />
          <figcaption className="absolute top-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white">Dr Prachi Laddha</figcaption>
        </figure>
      ))}
    </div>
  );
}

export const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32" data-testid="about-section">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-14 items-center">
        <Reveal className="lg:col-span-5 relative lg:self-start">
          <div className="arch relative overflow-hidden h-[460px] sm:h-[600px] bg-[#164039]" data-testid="about-portrait-frame">
            <img src={profilePortrait} alt="Dr Prachi Laddha in a black checked shirt" loading="lazy" className="w-full h-full object-cover object-center" />
            <span className="absolute bottom-6 left-6 right-6 rounded-2xl bg-[#FAF9F5]/95 px-4 py-3 text-xs text-[#43615B]">Dr Prachi Laddha, BDS</span>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="font-serif-d text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-[#112F2A] mb-8">
            <MaskLines inView lines={["Meet", <em key="e" className="text-[#164039]">Dr. Prachi Laddha.</em>]} />
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-[#43615B]">Dr Prachi has cared for patients with tooth pain, gum problems and damaged teeth. On your call, she’ll help you understand your options and when to see a dentist in person.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-testid="about-bio-list">
            {[
              [Stethoscope, "5+ years of clinical experience", "From routine check-ups to root canal treatment and crowns."],
              [GraduationCap, "Bachelor of Dental Surgery", "Rural Dental College, Loni"],
              [Award, "6 months of clinical training", "Hands-on dentistry at KDC Dental Academy, Bengaluru"],
              [Heart, "Two family firsts", "The first doctor in her family and the first to open her own clinic, Absolute Dental Care."],
            ].map(([Icon, title, detail]) => (
              <li key={title} className="rounded-2xl border border-[#D7E4DC] p-5">
                <Icon aria-hidden="true" className="mb-3 h-6 w-6 text-[#43615B]" />
                <strong className="block text-lg">{title}</strong>
                <span className="text-sm text-[#43615B]">{detail}</span>
              </li>
            ))}
          </ul>
          <a href="https://dciindia.gov.in/DentistDetails.aspx" className="mt-4 flex items-center gap-3 rounded-2xl bg-[#E8EFEA] p-4 text-sm font-semibold text-[#164039]" data-testid="about-registration-note"><BadgeCheck aria-hidden="true" /> Verify Maharashtra registration A-42176 <span aria-hidden="true">↗</span></a>
          <Reveal className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-[#164039]">
            <a href="https://in.linkedin.com/in/dr-prachi-laddha-2a4687233" target="_blank" rel="noopener noreferrer" className="link-u pb-1 inline-flex items-center gap-2"><Linkedin className="w-4 h-4" />LinkedIn</a>
            <a href="https://www.instagram.com/absolutedentalcare2021/" target="_blank" rel="noopener noreferrer" className="link-u pb-1 inline-flex items-center gap-2" data-testid="about-instagram-link"><Instagram className="w-4 h-4" />Instagram</a>
            <a href="https://www.youtube.com/@dr.prachiladdha" target="_blank" rel="noopener noreferrer" className="link-u pb-1 inline-flex items-center gap-2" data-testid="about-youtube-link"><Youtube className="w-4 h-4" />YouTube</a>
          </Reveal>
        </div>
      </div>
      <section id="training" aria-labelledby="training-heading" className="max-w-[1320px] mx-auto px-5 sm:px-8 mt-12 scroll-mt-24">
        <h3 id="training-heading" className="font-serif-d text-3xl text-[#164039]">Clinical experience and training</h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#43615B]">Dr Prachi completed her BDS examination in June 2018. Pravara Institute of Medical Sciences conferred her degree on 3 March 2020. She ran Absolute Dental Care in Trimbakeshwar, Nashik, from November 2021 to April 2026.</p>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {[
            ["August 2018–August 2019", "Dental intern", "Full-time internship at Pravara Institute of Medical Sciences in Loni, Maharashtra."],
            ["January–March 2020", "Associate dentist intern", "Internship at Dr Mane’s Dental Clinic in Pune district, with experience in aesthetic and restorative dentistry."],
            ["March 2021", "Dentalwiz apprenticeship", "Studied clinical dentistry at Dentalwiz in Pune district. Her training with Dr Shail Jaggi included five days of classroom teaching and hands-on practice."],
            ["April–May 2021", "Pledge a Smile", "Volunteered with Pledge a Smile in Maharashtra."],
            ["May–October 2021", "Comprehensive Clinical Dentistry Training & Internship", "Six-month student internship at KDC Dental Academy in Rajarajeshwari Nagar, Bengaluru."],
            ["9–11 September 2021", "Mastering Smile Transformations", "A three-day advanced hands-on course in aesthetic dentistry with Dr Kshama Chandan in Pune, India."],
            ["26 March 2024", "Masterclass in Social Media Marketing for Dentistry", "Conducted by Dr Kshama Chandan."],
          ].map(([date, title, detail]) => (
            <li key={title} className="border-t border-[#D7E4DC] py-5">
              <p className="text-sm font-semibold text-[#43615B]">{date}</p>
              <h4 className="mt-2 font-serif-d text-2xl text-[#112F2A]">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#43615B]">{detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <section id="recognition" aria-labelledby="recognition-heading" className="max-w-[1320px] mx-auto px-5 sm:px-8 mt-8 scroll-mt-24">
        <h3 id="recognition-heading" className="font-serif-d text-2xl text-[#112F2A] py-3">Awards &amp; certificates</h3>
        <div className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-[#112F2A] text-[#FAF9F5]">
          <div className="p-7 sm:p-12 lg:p-16 self-center">
            <dl className="mt-8 divide-y divide-[#E6C38F]/25 border-y border-[#E6C38F]/25">
              {[
                ["Certificate of Appreciation", "Dr Kshama Chandan"],
                ["Academy recognition", "KDC Dental Academy"],
                ["Clinical training certificate", "Dentalwiz Learning"],
                ["Bachelor of Dental Surgery", "Pravara Institute of Medical Sciences"],
              ].map(([title, issuer]) => (
                <div key={title} className="py-4">
                  <dt className="font-serif-d text-xl">{title}</dt>
                  <dd className="mt-1 text-sm text-[#C9D6D1]">{issuer}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="relative self-center mx-5 mb-5 md:m-8 lg:m-10">
            <img src="/img/gallery/appreciation.webp" alt="Dr Prachi Laddha holding her framed Certificate of Appreciation" loading="lazy" width="960" height="1280" className="w-full h-auto rounded-xl" />
            <figcaption className="absolute bottom-4 left-4 rounded bg-[#112F2A]/90 px-3 py-2 text-sm text-white">Dr Prachi Laddha</figcaption>
          </figure>
        </div>
      </section>
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 mt-16">
        <h3 className="font-serif-d text-3xl sm:text-4xl text-[#112F2A] mb-6">Clinic photo gallery</h3>
        <GalleryGrid photos={galleryPhotos.slice(0, 3)} />
        <details className="mt-6">
          <summary className="cursor-pointer py-3 font-semibold text-[#164039]">View more clinic photos and videos</summary>
          <GalleryGrid photos={galleryPhotos.slice(3)} />
          <h3 className="font-serif-d text-3xl sm:text-4xl text-[#112F2A] mt-12 mb-6">Clinic videos</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((number) => (
              <video key={number} controls playsInline preload="metadata" aria-label={`Clinic video ${number}`} className="w-full aspect-[3/4] object-contain rounded-2xl bg-black" src={`/videos/clinic/visit-${number}.mp4`} />
            ))}
          </div>
        </details>
      </div>
    </section>
  );
};
