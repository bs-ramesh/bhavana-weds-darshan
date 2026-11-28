import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export default function EnvelopeIntro({ onOpen }) {
  const { couple, displayDate } = weddingConfig;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-maroon p-6 text-ivory"
    >
      {/* Decorative outer and inner gold borders */}
      <div className="relative w-full max-w-md rounded-3xl border border-gold/50 bg-maroon/95 p-8 sm:p-12 text-center shadow-2xl">
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/25" />

        <p className="text-xs uppercase tracking-[0.3em] text-gold">
          You Are Cordially Invited
        </p>

        <h1 className="font-script text-5xl sm:text-6xl text-ivory my-6 leading-tight">
          {couple.bride} <span className="text-gold">&amp;</span> {couple.groom}
        </h1>

        <p className="font-serif text-sm tracking-widest uppercase text-ivory/80 mb-8">
          {displayDate}
        </p>

        {/* Wax-seal style tap button */}
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-3 rounded-full border border-gold bg-gold/15 px-7 py-3.5 text-sm font-medium tracking-wider uppercase text-ivory shadow-lg transition hover:bg-gold hover:text-maroon cursor-pointer"
        >
          <MailOpen className="h-4 w-4 text-gold transition group-hover:text-maroon" />
          Tap to Open Invitation
        </motion.button>

        <p className="mt-5 text-[11px] tracking-wide text-ivory/50">
          Tap with sound on for the full experience
        </p>
      </div>
    </motion.div>
  );
}