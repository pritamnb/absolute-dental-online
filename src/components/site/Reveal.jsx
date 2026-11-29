import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 32, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.95, delay, ease }}
    {...rest}
  >
    {children}
  </motion.div>
);

const lineV = { hidden: { y: "105%" }, show: { y: "0%" } };

export const MaskLines = ({ lines, className = "", delay = 0, inView = false }) => (
  <motion.span
    className={`block ${className}`}
    initial="hidden"
    {...(inView ? { whileInView: "show", viewport: { once: true, amount: 0.1 } } : { animate: "show" })}
    transition={{ staggerChildren: 0.12, delayChildren: delay }}
  >
    {lines.map((l, i) => (
      <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
        <motion.span className="block" variants={lineV} transition={{ duration: 1.1, ease }}>
          {l}
        </motion.span>
      </span>
    ))}
  </motion.span>
);
