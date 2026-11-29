import { motion } from "framer-motion";
import { waLink } from "./contact";

export const WhatsAppButton = () => (
  <motion.a
    href={waLink("Hello Dr. Prachi, I'd like to ask about an online dental consultation.")}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Message us on WhatsApp"
    data-testid="whatsapp-float-button"
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.8, type: "spring", stiffness: 200, damping: 16 }}
    whileHover={{ scale: 1.06 }}
    whileTap={{ scale: 0.94 }}
    className="group fixed z-[70] bottom-5 right-5 sm:bottom-8 sm:right-8 flex items-center gap-3 rounded-full bg-[#25D366] text-[#0B2B1A] pl-4 pr-4 sm:pr-6 py-3.5 shadow-[0_18px_40px_-12px_rgba(14,41,36,0.55)]"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
    <svg viewBox="0 0 32 32" className="relative w-7 h-7" fill="currentColor" aria-hidden="true">
      <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.4 16 26.4Zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2l-1 1.3c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6.4-.6c.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.1 2.9 1.1 3.5.9 4.1.9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4Z" />
    </svg>
    <span className="relative hidden sm:block font-semibold text-sm">Chat on WhatsApp</span>
  </motion.a>
);
