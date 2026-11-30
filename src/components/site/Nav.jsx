import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  ["#services", "Dental concerns"],
  ["#how", "How it works"],
  ["#about", "Meet Dr. Prachi"],
  ["#reviews", "Patient reviews"],
  ["#faqs", "Common questions"],
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  return (
    <header onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} className="sticky top-0 z-50 bg-[#FAF9F5]/85 backdrop-blur-xl border-b border-[#164039]/10" data-testid="main-navbar">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-2 sm:gap-4">
        <Logo />
        <nav className="hidden xl:flex items-center gap-6 text-[14px] font-medium text-[#183933]">
          {links.map(([h, l]) => (
            <a key={h} href={h} className="link-u pb-1" data-testid={`nav-link-${h.slice(1)}`}>{l}</a>
          ))}
        </nav>
        <a href="#booking" data-testid="nav-cta-booking" className="ml-auto inline-flex group items-center gap-2 rounded-full bg-[#164039] text-[#FAF9F5] px-3 sm:pl-5 sm:pr-2 min-h-11 py-2 text-sm font-semibold hover:bg-[#0E2924] transition-colors duration-300">
          <span className="sm:hidden">Book ₹199</span><span className="hidden sm:inline">Book · ₹199</span>
          <span className="hidden sm:grid place-items-center w-8 h-8 rounded-full bg-[#C98B3B] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="w-4 h-4" /></span>
        </a>
        <button ref={toggle} aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined} className="shrink-0 xl:hidden w-11 h-11 grid place-items-center rounded-full border border-[#164039]/20 text-[#164039]" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} data-testid="mobile-menu-toggle">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-navigation" aria-label="Main navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="xl:hidden max-h-[calc(100dvh-76px)] overflow-y-auto bg-[#FAF9F5] border-t border-[#164039]/10" data-testid="mobile-menu">
            <div className="px-6 py-6 flex flex-col gap-1">
              {[...links, ["#booking", "Book a consultation"]].map(([h, l]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="flex min-h-11 items-center font-serif-d text-2xl text-[#164039]" data-testid={`mobile-link-${h.slice(1)}`}>{l}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
