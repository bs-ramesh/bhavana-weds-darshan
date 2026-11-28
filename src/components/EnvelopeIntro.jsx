import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export default function EnvelopeIntro({ onOpen }) {
  const { couple, displayDate, city } = weddingConfig;
  const brideInitial = couple.bride?.[0] || "B";
  const groomInitial = couple.groom?.[0] || "D";

  return (
    <motion.div
      initial={{ opacity: 1 }}
      // Keeps overlay mounted until the flap opens and card glides out
      exit={{ opacity: 0, transition: { delay: 1.45, duration: 0.35, ease: "easeOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#4B121D_0%,#25070D_100%)] px-6 select-none"
    >
      {/* Top Header Text */}
      {/* Top Header Text */}
{/* Top Header Text */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }}
        exit={{ opacity: 0, y: -18, transition: { duration: 0.25 } }}
        className="mb-10 flex flex-col items-center text-center"
      >
        <h1 className="font-royal font-semibold uppercase text-2xl sm:text-3xl tracking-[0.22em] bg-gradient-to-b from-[#FFF3D1] via-[#E5BE73] to-gold bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(201,154,73,0.45)] px-2 py-1">
          You&apos;re Invited
        </h1>
        <div className="mt-2.5 flex items-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/75" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/75" />
        </div>
      </motion.div>

      {/* 3D Perspective Stage for the Envelope */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } }}
        exit={{
          y: 42,
          transition: { duration: 0.85, delay: 0.75, ease: [0.22, 1, 0.36, 1] },
        }}
        style={{ perspective: "1200px" }}
        className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[1.45/1]"
      >
        {/* Envelope Back Base */}
        <div className="absolute inset-0 z-0 rounded-lg bg-[#47101A] shadow-[0_24px_55px_rgba(0,0,0,0.6)] border border-gold/35" />

        {/* Inner Ivory Invitation Card (slides out after flap opens) */}
        <motion.div
          initial={{ y: 0, scale: 0.96 }}
          exit={{
            y: [0, -108, -126],
            scale: [0.96, 1.02, 1.07],
            transition: {
              duration: 0.85,
              delay: 0.62,
              times: [0, 0.7, 1],
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-md border border-gold/60 bg-ivory px-5 py-4 text-center shadow-lg"
        >
          <div className="pointer-events-none absolute inset-1.5 rounded-sm border border-gold/30" />
          <p className="text-[9px] uppercase tracking-[0.28em] text-gold font-semibold">
            {couple.tagline}
          </p>
          <h2 className="font-script text-4xl sm:text-5xl text-maroon my-1.5 leading-none">
            {couple.bride} &amp; {couple.groom}
          </h2>
          <p className="font-serif text-xs sm:text-sm text-ink mt-1">{displayDate}</p>
          <p className="text-[10px] text-ink/65 mt-0.5">{city}</p>
        </motion.div>

        {/* Envelope Front Pocket (Left, Right, and Bottom Folds) */}
        <div className="pointer-events-none absolute inset-0 z-20 rounded-lg overflow-hidden">
          {/* Left Fold */}
          <div
            style={{ clipPath: "polygon(0 0, 52% 52%, 0 100%)" }}
            className="absolute inset-0 bg-gradient-to-br from-[#6B1D2A] to-[#561420]"
          />
          {/* Right Fold */}
          <div
            style={{ clipPath: "polygon(100% 0, 48% 52%, 100% 100%)" }}
            className="absolute inset-0 bg-gradient-to-bl from-[#6B1D2A] to-[#561420]"
          />
          {/* Bottom Fold */}
          <div
            style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }}
            className="absolute inset-0 bg-gradient-to-t from-[#5A1521] via-[#6B1D2A] to-[#74202F]"
          />
          {/* Subtle Gold Foil Fold Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <polyline
              points="0,100 50,45 100,100"
              fill="none"
              stroke="rgba(201,154,73,0.45)"
              strokeWidth="0.6"
            />
            <line
              x1="0"
              y1="0"
              x2="46"
              y2="49"
              stroke="rgba(201,154,73,0.28)"
              strokeWidth="0.5"
            />
            <line
              x1="100"
              y1="0"
              x2="54"
              y2="49"
              stroke="rgba(201,154,73,0.28)"
              strokeWidth="0.5"
            />
          </svg>
        </div>

        {/* Top Triangular Flap (flips open in 3D and drops behind the rising card) */}
        <motion.div
          initial={{ rotateX: 0, zIndex: 30 }}
          exit={{
            rotateX: 180,
            zIndex: 5,
            transition: {
              rotateX: { duration: 0.65, delay: 0.2, ease: [0.4, 0, 0.2, 1] },
              zIndex: { delay: 0.5, duration: 0 },
            },
          }}
          style={{
            transformOrigin: "top center",
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#7A2231] via-maroon to-[#561420] drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
        >
          {/* Gold V-trim along the flap edge */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <polyline
              points="0,0 50,98 100,0"
              fill="none"
              stroke="rgba(201,154,73,0.75)"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>

        {/* Gold Embossed Wax Seal Button */}
        <motion.button
          type="button"
          onClick={onOpen}
          aria-label="Tap seal to open wedding invitation"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          exit={{
            scale: 0.55,
            opacity: 0,
            rotate: -25,
            transition: { duration: 0.28, ease: "easeIn" },
          }}
          className="absolute top-[58%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#E2BC72] via-gold to-[#8F6520] p-1 shadow-[0_8px_24px_rgba(0,0,0,0.55)] cursor-pointer"
        >
          {/* Pulsing Outer Halo */}
          <motion.span
            animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.12, 0.55] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -inset-2 rounded-full border border-gold/75"
          />

          {/* Inner Stamped Medallion */}
          <span className="inline-flex items-center gap-1 font-royal text-lg sm:text-xl font-semibold text-[#3A140A]">
              <span>{brideInitial}</span>
              <Heart className="h-3.5 w-3.5 fill-maroon text-[#3A140A]" strokeWidth={2} />
              <span>{groomInitial}</span>
            </span>
        </motion.button>
      </motion.div>

      {/* Bottom Tap Prompt */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75, transition: { duration: 0.8, delay: 0.3 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        className="mt-12 text-[11px] uppercase tracking-[0.28em] text-ivory/65"
      >
        Tap the seal to open • Sound on
      </motion.p>
    </motion.div>
  );
}