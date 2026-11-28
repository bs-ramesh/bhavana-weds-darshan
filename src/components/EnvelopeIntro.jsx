import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

// Rich royal wood/lacquer depth for the left and right doors
const doorSurfaceLeft = {
  backgroundImage:
    "linear-gradient(110deg, #4B111B 0%, #6B1D2A 48%, #581520 88%, #3A0C14 100%)",
};

const doorSurfaceRight = {
  backgroundImage:
    "linear-gradient(250deg, #4B111B 0%, #6B1D2A 48%, #581520 88%, #3A0C14 100%)",
};

export default function EnvelopeIntro({ onOpen }) {
  const { couple, displayDate } = weddingConfig;
  const brideInitial = couple.bride?.[0] || "B";
  const groomInitial = couple.groom?.[0] || "D";

  return (
    <motion.div
      initial={{ opacity: 1 }}
      // Keeps overlay mounted until doors finish swinging open
      exit={{ opacity: 0, transition: { delay: 1.25, duration: 0.25 } }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
    >
      {/* Warm golden glow that blooms as the doors part */}
      <motion.div
        initial={{ opacity: 0 }}
        exit={{
          opacity: [0, 0.75, 0],
          transition: { duration: 1.15, delay: 0.15, ease: "easeOut" },
        }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,73,0.45)_0%,rgba(253,251,247,0.15)_45%,transparent_75%)]"
      />

      {/* 3D Perspective Stage */}
      <motion.div
        style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        exit={{
          scale: 1.05,
          transition: { duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
        }}
        className="relative flex h-full w-full"
      >
        {/* Left Royal Door (swings inward) */}
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          exit={{
            rotateY: 102,
            opacity: [1, 1, 0],
            transition: {
              rotateY: { duration: 1.15, delay: 0.18, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.35, delay: 0.98 },
            },
          }}
          style={{ ...doorSurfaceLeft, transformOrigin: "left center" }}
          className="relative h-full w-1/2 border-r border-gold/80 shadow-[inset_-12px_0_28px_rgba(0,0,0,0.45)]"
        >
          {/* Outer inset gold border */}
          <div className="pointer-events-none absolute inset-y-5 left-4 right-2 sm:inset-y-8 sm:left-8 sm:right-3 border border-gold/40 rounded-tl-[110px] sm:rounded-tl-[160px]" />

          {/* Upper & lower carved door panels */}
          <div className="pointer-events-none absolute top-14 bottom-[52%] left-8 right-5 sm:top-20 sm:left-14 sm:right-8 border border-gold/25 rounded-tl-[85px] sm:rounded-tl-[120px] bg-black/10" />
          <div className="pointer-events-none absolute top-[54%] bottom-12 left-8 right-5 sm:bottom-16 sm:left-14 sm:right-8 border border-gold/25 bg-black/10" />

          {/* Left brass-style door ring near seam */}
          <div className="pointer-events-none absolute top-1/2 right-4 sm:right-7 -translate-y-1/2 flex flex-col items-center">
            <span className="h-3 w-3 rounded-full border border-gold bg-gold/30 shadow-sm" />
            <span className="-mt-1 h-8 w-8 sm:h-10 sm:w-10 rounded-full border-2 border-gold/80 shadow-[0_2px_8px_rgba(0,0,0,0.5)]" />
          </div>
        </motion.div>

        {/* Right Royal Door (swings inward) */}
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          exit={{
            rotateY: -102,
            opacity: [1, 1, 0],
            transition: {
              rotateY: { duration: 1.15, delay: 0.18, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.35, delay: 0.98 },
            },
          }}
          style={{ ...doorSurfaceRight, transformOrigin: "right center" }}
          className="relative h-full w-1/2 border-l border-gold/80 shadow-[inset_12px_0_28px_rgba(0,0,0,0.45)]"
        >
          {/* Outer inset gold border */}
          <div className="pointer-events-none absolute inset-y-5 right-4 left-2 sm:inset-y-8 sm:right-8 sm:left-3 border border-gold/40 rounded-tr-[110px] sm:rounded-tr-[160px]" />

          {/* Upper & lower carved door panels */}
          <div className="pointer-events-none absolute top-14 bottom-[52%] right-8 left-5 sm:top-20 sm:right-14 sm:left-8 border border-gold/25 rounded-tr-[85px] sm:rounded-tr-[120px] bg-black/10" />
          <div className="pointer-events-none absolute top-[54%] bottom-12 right-8 left-5 sm:bottom-16 sm:right-14 sm:left-8 border border-gold/25 bg-black/10" />

          {/* Right brass-style door ring near seam */}
          <div className="pointer-events-none absolute top-1/2 left-4 sm:left-7 -translate-y-1/2 flex flex-col items-center">
            <span className="h-3 w-3 rounded-full border border-gold bg-gold/30 shadow-sm" />
            <span className="-mt-1 h-8 w-8 sm:h-10 sm:w-10 rounded-full border-2 border-gold/80 shadow-[0_2px_8px_rgba(0,0,0,0.5)]" />
          </div>
        </motion.div>
      </motion.div>

      {/* Center Archway Emblem & Tap Trigger */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }}
        exit={{
          opacity: 0,
          scale: 0.88,
          transition: { duration: 0.28, ease: "easeIn" },
        }}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center text-ivory"
      >
        {/* Couple Title Plaque */}
        <div className="mb-8 rounded-2xl border border-gold/40 bg-maroon/90 px-7 py-5 backdrop-blur-xs shadow-xl">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] text-gold">
            Welcome to the Wedding of
          </p>
          <h1 className="font-script text-5xl sm:text-6xl text-ivory mt-2 leading-tight">
            {couple.bride} <span className="text-gold">&amp;</span> {couple.groom}
          </h1>
          <p className="font-serif text-xs sm:text-sm tracking-[0.22em] uppercase text-ivory/75 mt-2">
            {displayDate}
          </p>
        </div>

        {/* Center Door Latch / Medallion Button */}
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="pointer-events-auto group relative flex flex-col items-center justify-center rounded-full border-2 border-gold bg-maroon px-8 py-4 shadow-[0_0_30px_rgba(0,0,0,0.6)] transition hover:bg-gold hover:text-maroon cursor-pointer"
        >
          <motion.span
            animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.15, 0.55] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-2 rounded-full border border-gold/70"
          />
          <span className="font-serif text-sm tracking-[0.25em] uppercase text-gold transition group-hover:text-maroon">
            {brideInitial} &amp; {groomInitial}
          </span>
          <span className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory transition group-hover:text-maroon">
            Tap to Enter
          </span>
        </motion.button>

        <p className="mt-7 text-[11px] tracking-widest uppercase text-ivory/60">
          Tap with sound on
        </p>
      </motion.div>
    </motion.div>
  );
}