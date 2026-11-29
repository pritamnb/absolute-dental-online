import { motion, useTransform } from "framer-motion";
import { ToothMark } from "./Logo";
import { useTilt } from "./Hero";
import { ease } from "./Reveal";

const RING = "ONLINE DENTAL GUIDANCE · INDIA · IST · ";

export const HeroVisual = ({ progress }) => {
  const { rx, ry, onMove, onLeave } = useTilt();
  const imgY = useTransform(progress, [0, 1], ["0%", "18%"]);
  const cardY = useTransform(progress, [0, 1], [0, -70]);

  return (
    <div className="relative mx-auto w-full max-w-[520px] [perspective:1200px]" onMouseMove={onMove} onMouseLeave={onLeave} data-testid="hero-visual">
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.4, delay: 0.35, ease }}
          className="arch relative overflow-hidden h-[470px] sm:h-[600px] bg-[#164039] shadow-[0_40px_90px_-30px_rgba(14,41,36,0.55)]"
        >
          <motion.img style={{ y: imgY }} initial={{ scale: 1.3 }} animate={{ scale: 1.12 }} transition={{ duration: 2.2, delay: 0.35, ease }} src="/img/smile.jpg" alt="A natural, relaxed smile" className="absolute inset-0 w-full h-[115%] -top-[8%] object-cover" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,transparent_30%,rgba(14,41,36,0.55)_100%)]" />
        </motion.div>

        <motion.div style={{ translateZ: 60 }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 1.3, ease }} className="absolute top-16 -left-3 sm:-left-10 rounded-2xl bg-white/80 backdrop-blur-xl px-4 py-3 text-xs text-[#30584E] flex items-center gap-2 shadow-xl" data-testid="hero-chip">
          <span className="w-2 h-2 rounded-full bg-[#6BB298] animate-pulse" /> A calmer way to approach dental care
        </motion.div>

        <motion.div style={{ y: cardY, translateZ: 90 }} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.45, ease }} className="absolute left-4 right-4 sm:-left-12 sm:right-14 -bottom-8 rounded-3xl bg-[#FAF9F5]/95 backdrop-blur-xl p-5 shadow-[0_30px_60px_-20px_rgba(14,41,36,0.4)] border border-white" data-testid="hero-appointment-card">
          <div className="flex items-center justify-between mb-3">
            <span className="font-serif-d text-lg text-[#112F2A]">Your smile, your schedule</span>
            <span className="font-mono-d text-[10px] tracking-widest bg-[#F4EADB] text-[#835B32] rounded-full px-2.5 py-1">IST</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs rounded-lg px-3 py-2 bg-[#164039] text-white">Dental guidance</span>
            <span className="text-xs rounded-lg px-3 py-2 border border-[#D7E4DC] text-[#43615B]">Preventive care</span>
            <span className="text-xs rounded-lg px-3 py-2 border border-[#D7E4DC] text-[#43615B]">Mon · 10:00 IST</span>
          </div>
          <p className="text-xs text-[#5A746F]">Pick a topic and a time — confirm in one WhatsApp message.</p>
        </motion.div>

        <motion.div style={{ translateZ: 120 }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 1.6, ease }} className="absolute -top-8 -right-2 sm:-right-8 w-28 h-28 sm:w-32 sm:h-32" data-testid="hero-ring-badge">
          <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 w-full h-full">
            <defs><path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
            <circle cx="60" cy="60" r="59" fill="#C98B3B" />
            <text className="font-mono-d" fontSize="9.2" letterSpacing="2.2" fill="#0E2924"><textPath href="#ring">{RING}</textPath></text>
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[#0E2924]"><ToothMark className="w-9 h-9" dot="#FAF9F5" /></span>
        </motion.div>
      </motion.div>
    </div>
  );
};
