// Single source of truth for SEO metadata. Read by index.html injection,
// JSON-LD, robots.txt and sitemap.xml (see scripts/prerender.mjs).
import { WHATSAPP_DISPLAY } from "@/components/site/contact";

export const SITE = {
  url: "https://absolutedental.in",
  name: "Absolute Dental Online",
  title: "Online Dental Consultation in India | Dr. Prachi Laddha, BDS",
  description:
    "Online dental consultations with Dr. Prachi Laddha, BDS — over 5 years of clinical experience at Absolute Dental Care, Trimbakeshwar, Nashik. Book on WhatsApp.",
  image: "/img/smile.jpg",
  phone: WHATSAPP_DISPLAY.replace(/\s/g, ""),
  sameAs: [
    "https://www.instagram.com/absolutedentalcare2021/",
    "https://www.youtube.com/@dr.prachiladdha",
  ],
};
