import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  ["#services", "What we offer"],
  ["#how", "How it works"],
  ["#about", "Meet Prachi"],
  ["#reviews", "Patient feedback"],
  ["#faqs", "FAQs"],
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F5]/85 backdrop-blur-xl border-b border-[#164039]/10" data-testid="main-navbar">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-6">
        <Logo />
        <nav className="hidden lg:flex items-center gap-9 text-[14px] font-medium text-[#183933]">
          {links.map(([h, l]) => (
            <a key={h} href={h} className="link-u pb-1" data-testid={`nav-link-${h.slice(1)}`}>{l}</a>
          ))}
        </nav>
        <a href="#booking" data-testid="nav-cta-booking" className="hidden sm:inline-flex group items-center gap-2 rounded-full bg-[#164039] text-[#FAF9F5] pl-5 pr-2 py-2 text-sm font-semibold hover:bg-[#0E2924] transition-colors duration-300">
          Book consultation
          <span className="grid place-items-center w-8 h-8 rounded-full bg-[#C98B3B] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="w-4 h-4" /></span>
        </a>
        <button className="lg:hidden w-11 h-11 grid place-items-center rounded-full border border-[#164039]/20 text-[#164039]" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} data-testid="mobile-menu-toggle">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="lg:hidden overflow-hidden bg-[#FAF9F5] border-t border-[#164039]/10" data-testid="mobile-menu">
            <div className="px-6 py-6 flex flex-col gap-5">
              {[...links, ["#booking", "Book a consultation"]].map(([h, l]) => (
                <a key={h} href={h} onClick={() => setOpen(false)} className="font-serif-d text-2xl text-[#164039]" data-testid={`mobile-link-${h.slice(1)}`}>{l}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
