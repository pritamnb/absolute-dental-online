export const ToothMark = ({ className = "w-6 h-6", dot = "#C98B3B" }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 9c-5.6-3.4-12.5-1-12.5 7.4 0 7.6 4.6 19.6 8.6 19.6 2.6 0 1.3-8.6 3.9-8.6s1.3 8.6 3.9 8.6c4 0 8.6-12 8.6-19.6C36.5 8 29.6 5.6 24 9Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
    <circle cx="31" cy="15.5" r="2.2" fill={dot} />
  </svg>
);

export const Logo = ({ light = false, testId = "brand-logo" }) => (
  <a href="#top" data-testid={testId} className="flex items-center gap-3 group">
    <span className={`grid place-items-center w-11 h-11 rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] ${light ? "bg-[#FAF9F5] text-[#164039]" : "bg-[#164039] text-[#FAF9F5]"}`}>
      <ToothMark />
    </span>
    <span className={`leading-none ${light ? "text-[#FAF9F5]" : "text-[#164039]"}`}>
      <span className="font-serif-d text-xl tracking-tight">absolute dental</span>
      <span className={`block font-mono-d text-[10px] tracking-[0.28em] mt-1 ${light ? "text-[#E6C38F]" : "text-[#8D6B2D]"}`}>ONLINE · INDIA</span>
    </span>
  </a>
);
