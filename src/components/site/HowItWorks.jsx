const steps = [
  ["01", "Pay for your consultation", "Pay ₹199 online."],
  ["02", "Confirm on WhatsApp", "Send your preferred time. The clinic confirms by message."],
  ["03", "Receive clear next steps", "Discuss your concern and whether you need an in-person visit."],
];

export const HowItWorks = () => (
  <section id="how" aria-labelledby="how-heading" className="bg-[#F2F6F3] py-8 sm:py-10" data-testid="how-section">
    <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
      <h2 id="how-heading" className="font-serif-d text-3xl tracking-tight text-[#112F2A] sm:text-4xl">
        From wondering <em>to understanding.</em>
      </h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-6">
        {steps.map(([number, title, description]) => (
          <li key={number} className="flex items-baseline gap-3 border-t border-[#164039]/20 pt-3" data-testid={`how-step-${number}`}>
            <span aria-hidden="true" className="font-serif-d text-xl italic text-[#865C28]">{number}</span>
            <div>
              <h3 className="font-semibold text-[#112F2A]">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-[#43615B]">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
