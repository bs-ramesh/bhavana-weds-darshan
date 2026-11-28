import { motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

// Slow-falling Indian wedding flowers (marigold, jasmine & rose petals)
const fallingPetals = [
  { id: 1, left: "6%", size: 18, type: "marigold", duration: 12, delay: 0, drift: 26 },
  { id: 2, left: "15%", size: 14, type: "jasmine", duration: 14, delay: 2.2, drift: -22 },
  { id: 3, left: "24%", size: 16, type: "rose", duration: 11.5, delay: 4.5, drift: 30 },
  { id: 4, left: "34%", size: 13, type: "jasmine", duration: 15, delay: 1.4, drift: -18 },
  { id: 5, left: "44%", size: 17, type: "marigold", duration: 13.5, delay: 6.1, drift: 20 },
  { id: 6, left: "56%", size: 15, type: "rose", duration: 12.5, delay: 3.0, drift: -28 },
  { id: 7, left: "67%", size: 14, type: "jasmine", duration: 14.5, delay: 0.8, drift: 24 },
  { id: 8, left: "77%", size: 18, type: "marigold", duration: 11.8, delay: 5.2, drift: -26 },
  { id: 9, left: "86%", size: 16, type: "rose", duration: 13.2, delay: 2.7, drift: 22 },
  { id: 10, left: "93%", size: 14, type: "jasmine", duration: 15.2, delay: 4.0, drift: -20 },
  { id: 11, left: "11%", size: 15, type: "rose", duration: 13.8, delay: 7.4, drift: 28 },
  { id: 12, left: "82%", size: 16, type: "marigold", duration: 12.8, delay: 8.2, drift: -24 },
];

// Subtle ambient floating gold dust motes
const goldDust = [
  { id: 1, left: "12%", top: "18%", size: 4, duration: 5.5, delay: 0 },
  { id: 2, left: "84%", top: "22%", size: 3, duration: 6.2, delay: 1.1 },
  { id: 3, left: "22%", top: "74%", size: 3, duration: 5.8, delay: 0.6 },
  { id: 4, left: "78%", top: "70%", size: 4, duration: 6.6, delay: 1.5 },
  { id: 5, left: "50%", top: "12%", size: 3, duration: 5.2, delay: 0.9 },
  { id: 6, left: "88%", top: "48%", size: 3, duration: 6.0, delay: 0.3 },
];

function PetalGraphic({ type }) {
  if (type === "marigold") {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
        <path
          d="M12 2C14.5 5 17 5 18 7.5C20.5 8.5 20.5 11 22 12C20.5 13 20.5 15.5 18 16.5C17 19 14.5 19 12 22C9.5 19 7 19 6 16.5C3.5 15.5 3.5 13 2 12C3.5 11 3.5 8.5 6 7.5C7 5 9.5 5 12 2Z"
          fill="#F59E0B"
          fillOpacity="0.88"
        />
        <circle cx="12" cy="12" r="3.5" fill="#FDE68A" fillOpacity="0.9" />
      </svg>
    );
  }

  if (type === "jasmine") {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
        <path
          d="M12 2C13.5 6.5 14 9 12 12C10 9 10.5 6.5 12 2ZM22 12C17.5 13.5 15 14 12 12C15 10 17.5 10.5 22 12ZM12 22C10.5 17.5 10 15 12 12C14 15 13.5 17.5 12 22ZM2 12C6.5 10.5 9 10 12 12C9 14 6.5 13.5 2 12Z"
          fill="#FFFBEB"
          fillOpacity="0.85"
        />
        <circle cx="12" cy="12" r="2.2" fill="#E5BE73" />
      </svg>
    );
  }

  // Rose petal
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
      <path
        d="M12 3C17.5 5.5 20 11 16.5 17C14 21 9 21.5 6.5 17.5C4 13.5 6.5 6 12 3Z"
        fill="#E11D48"
        fillOpacity="0.78"
      />
      <path
        d="M12 5C14.5 8 15 12 12.5 17"
        stroke="#FDA4AF"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        fill="none"
      />
    </svg>
  );
}

function LotusEmblem() {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      className="h-9 w-14 text-gold drop-shadow-[0_0_12px_rgba(201,154,73,0.45)]"
    >
      {/* Center petal */}
      <path
        d="M32 4C36 12 37 21 32 30C27 21 28 12 32 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Inner side petals */}
      <path
        d="M32 30C23 26 18 19 18 11C24 14 29 20 32 30Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M32 30C41 26 46 19 46 11C40 14 35 20 32 30Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Outer petals */}
      <path
        d="M30 31C20 31 11 27 8 20C15 20 23 24 30 31Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M34 31C44 31 53 27 56 20C49 20 41 24 34 31Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Subtle base arc */}
      <path d="M18 35H46" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="32" cy="35" r="2" fill="currentColor" />
    </svg>
  );
}

function CornerFiligree({ className = "" }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={`pointer-events-none h-12 w-12 sm:h-16 sm:w-16 text-gold/75 ${className}`}
    >
      <path
        d="M4 76V22C4 12.0589 12.0589 4 22 4H76"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M12 68V26C12 18.268 18.268 12 26 12H68"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      <path
        d="M12 12L26 26M22 4C22 14 14 22 4 22"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      <circle cx="26" cy="26" r="2.2" fill="currentColor" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

// Staggered container synced to pop in right as the envelope finishes opening
const cardContainer = {
  hidden: { opacity: 0, scale: 0.92, y: 28 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 1.3,
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.14,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function SaveTheDate() {
  const { couple, saveTheDate, city } = weddingConfig;

  return (
    <section className="relative min-h-dvh w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#5D1523_0%,#390B14_55%,#21050A_100%)] px-4 py-8 sm:px-6 sm:py-12 flex items-center justify-center text-ivory">
      {/* Soft Champagne-Gold Spotlight Behind Arch */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-gold/12 blur-3xl" />

      {/* Slow-Rotating Subtle Mandala Watermark */}
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        viewBox="0 0 200 200"
        fill="none"
        className="pointer-events-none absolute h-[460px] w-[460px] sm:h-[620px] sm:w-[620px] text-gold/[0.06]"
      >
        <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
        <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.6" />
        <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" />
        {Array.from({ length: 12 }).map((_, idx) => (
          <ellipse
            key={idx}
            cx="100"
            cy="34"
            rx="10"
            ry="28"
            stroke="currentColor"
            strokeWidth="0.7"
            transform={`rotate(${idx * 30} 100 100)`}
          />
        ))}
      </motion.svg>

      {/* Ambient Floating Gold Dust */}
      {goldDust.map((dot) => (
        <motion.span
          key={dot.id}
          animate={{ y: [0, -18, 0], opacity: [0.15, 0.75, 0.15] }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
          }}
          className="pointer-events-none absolute rounded-full bg-[#F2D388] shadow-[0_0_8px_#C99A49]"
        />
      ))}

      {/* Slowly Falling Marigold, Jasmine & Rose Petals */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {fallingPetals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ y: "-10vh", x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: ["-10vh", "110vh"],
              x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
              rotate: [0, 140, 290, 420],
              opacity: [0, 0.85, 0.85, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
            }}
            className="absolute top-0"
          >
            <PetalGraphic type={petal.type} />
          </motion.div>
        ))}
      </div>

      {/* Grand Royal Palace Arch Card */}
      <motion.div
        variants={cardContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-lg rounded-t-[180px] sm:rounded-t-[230px] rounded-b-3xl border border-gold/60 bg-gradient-to-b from-[#4F111D]/90 via-[#3D0C16]/95 to-[#2D0810]/95 p-6 pt-14 pb-9 sm:p-12 sm:pt-18 text-center shadow-[0_25px_70px_rgba(0,0,0,0.65)] backdrop-blur-xs"
      >
        {/* Inner Gilded Arch Trim */}
        <div className="pointer-events-none absolute inset-3 rounded-t-[170px] sm:rounded-t-[220px] rounded-b-2xl border border-gold/30" />

        {/* Bottom Ornamental Corners */}
        <CornerFiligree className="absolute bottom-3 left-3 -rotate-90" />
        <CornerFiligree className="absolute bottom-3 right-3 rotate-180" />

        {/* Top Indian Lotus Emblem & Blessing */}
        <motion.div variants={fadeUp} className="flex flex-col items-center">
          <LotusEmblem />
          <p className="mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-gold/90">
            {couple.blessing}
          </p>
        </motion.div>

        {/* Highlighted "SAVE THE DATE" Ribbon */}
        <motion.div variants={fadeUp} className="mt-5 flex flex-col items-center">
          <h2 className="font-royal text-2xl sm:text-3xl font-semibold uppercase tracking-[0.26em] bg-gradient-to-b from-[#FFF6DC] via-[#E8C478] to-gold bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(201,154,73,0.4)]">
            Save The Date
          </h2>
          <div className="mt-2.5 flex items-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/80" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/80" />
          </div>
        </motion.div>

        {/* Couple Names */}
        <motion.div variants={fadeUp} className="my-7 sm:my-8">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-ivory/75 mb-3">
            For the wedding celebration of
          </p>
          <h1 className="font-script text-5xl sm:text-7xl text-ivory leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] px-2">
            {couple.bride}
          </h1>
          <div className="my-1 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gold/50" />
            <span className="font-serif italic text-xl sm:text-2xl text-gold">&amp;</span>
            <span className="h-px w-8 bg-gold/50" />
          </div>
          <h1 className="font-script text-5xl sm:text-7xl text-ivory leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] px-2">
            {couple.groom}
          </h1>
        </motion.div>

        {/* Grand Gilded Date Lockup */}
        <motion.div
          variants={fadeUp}
          className="mx-auto my-6 max-w-sm rounded-2xl border border-gold/45 bg-gradient-to-b from-gold/12 via-gold/5 to-transparent px-4 py-5 shadow-inner"
        >
          <p className="font-royal text-xs sm:text-sm uppercase tracking-[0.35em] text-gold">
            {saveTheDate.month}
          </p>

          <div className="my-2 flex items-center justify-center gap-4 sm:gap-5">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="font-royal text-3xl sm:text-4xl font-semibold tracking-wider bg-gradient-to-b from-[#FFF5D6] via-[#E5BE73] to-gold bg-clip-text text-transparent">
              {saveTheDate.days}
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <div className="flex items-center justify-center gap-3 text-xs tracking-[0.24em] uppercase text-ivory/85">
            <span className="font-royal font-medium text-gold">{saveTheDate.year}</span>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
            <span className="text-[11px] tracking-[0.18em] text-ivory/75">
              {saveTheDate.dayNames}
            </span>
          </div>
        </motion.div>

        {/* City */}
        <motion.div variants={fadeUp} className="mt-5 flex justify-center">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm tracking-[0.2em] uppercase text-ivory/85">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            <span>{city}</span>
          </div>
        </motion.div>

        {/* Scroll Prompt for the Main Invitation Below */}
        <motion.div
          variants={fadeUp}
          className="mt-7 flex flex-col items-center gap-1.5 text-gold/85"
        >
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-gold/90">
            Scroll below for the invitation
          </p>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5 text-gold" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}