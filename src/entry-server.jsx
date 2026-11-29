import React from "react";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "@/App";
import { faqs } from "@/components/site/Faq";
import { SITE } from "@/site";

export { SITE };

export function render() {
  const queryClient = new QueryClient();
  return renderToString(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </React.StrictMode>,
  );
}

// Structured data built from the same constants the page renders,
// so the FAQ markup can never disagree with the visible FAQ.
export function jsonLd() {
  const doctor = {
    "@type": "Person",
    "@id": `${SITE.url}/#dr-prachi-laddha`,
    name: "Dr. Prachi Laddha",
    honorificSuffix: "BDS",
    jobTitle: "Dentist",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Rural Dental College, Pravara Institute of Medical Sciences, Loni",
    },
    sameAs: ["https://www.youtube.com/@dr.prachiladdha"],
  };
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalBusiness",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      url: `${SITE.url}/`,
      description: SITE.description,
      image: `${SITE.url}${SITE.image}`,
      telephone: SITE.phone,
      medicalSpecialty: "Dentistry",
      areaServed: { "@type": "Country", name: "India" },
      availableLanguage: ["English", "Hindi", "Marathi"],
      founder: doctor,
      sameAs: SITE.sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: `${SITE.url}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}
