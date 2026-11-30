import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Reveal, MaskLines } from "./Reveal";

const SIGNUP_URL = "/api/signup.php";
const field = "w-full rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-[#FAF9F5] placeholder:text-[#9FB3AC] focus:outline-none focus:border-[#E6C38F] transition-colors";

export const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", website: "" });
  const [state, setState] = useState("idle");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch(SIGNUP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, phone: form.phone || null }),
      });
      if (!res.ok) throw new Error(`Signup failed: ${res.status}`);
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <section id="join" className="px-5 sm:px-8 py-10" data-testid="signup-section">
      <Reveal className="relative max-w-[1320px] mx-auto overflow-hidden rounded-[36px] bg-[#0E2924] text-[#FAF9F5] px-6 sm:px-14 py-16 sm:py-20 grid lg:grid-cols-12 gap-10 items-center">
        <div className="pointer-events-none absolute -right-32 -top-32 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,139,59,0.22),transparent_65%)]" />
        <div className="lg:col-span-5 relative">
          <div className="eyebrow light mb-6">Stay in touch</div>
          <h2 className="font-serif-d text-4xl sm:text-5xl tracking-tight leading-[1.04]">
            <MaskLines inView lines={["Join our", <em key="e" className="text-[#E6C38F]">patient list.</em>]} />
          </h2>
          <p className="mt-5 text-[#C9D6D1] leading-relaxed max-w-md">Leave your details and Dr. Prachi's team will get in touch about appointments and new consultation times.</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 relative">
          <AnimatePresence initial={false}>
            {state === "done" ? (
              <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-white/10 border border-white/15 p-8 flex gap-4" data-testid="signup-success">
                <span className="grid place-items-center w-11 h-11 rounded-full bg-[#C98B3B] shrink-0"><Check className="w-5 h-5" /></span>
                <div><p className="font-serif-d text-2xl">Thank you, you're on the list.</p><p className="text-sm text-[#C9D6D1] mt-2">We'll be in touch soon. For anything urgent, message us on WhatsApp.</p></div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} className="grid gap-3" data-testid="signup-form">
                <input required maxLength={80} value={form.name} onChange={set("name")} placeholder="Your name" className={field} data-testid="signup-name-input" />
                <input required type="email" value={form.email} onChange={set("email")} placeholder="Email address" className={field} data-testid="signup-email-input" />
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden="true" />
                <input type="tel" maxLength={20} value={form.phone} onChange={set("phone")} placeholder="Phone (optional)" className={field} data-testid="signup-phone-input" />
                <button disabled={state === "loading"} className="group mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-[#FAF9F5] text-[#164039] py-4 font-semibold hover:bg-white transition-colors disabled:opacity-70" data-testid="signup-submit-button">
                  {state === "loading" ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Join the list <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" /></>}
                </button>
                {state === "error" && <p className="text-sm text-[#F0B4A4]" data-testid="signup-error">Something went wrong. Please try again or message us on WhatsApp.</p>}
                <p className="text-xs text-[#9FB3AC]">We only use your details to contact you about appointments. Please don't include health details here. <a className="underline" href="/patient-policies.html#privacy">Patient privacy</a></p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
};
