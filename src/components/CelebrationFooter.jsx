import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music } from "lucide-react";

// Upward sparkle burst when guests tap the dancing band
const cheerBurstParticles = Array.from({ length: 16 }, (_, i) => {
  const angle = -165 + i * 10;
  const rad = (angle * Math.PI) / 180;
  const dist = 65 + (i % 3) * 32;
  const colors = ["#F59E0B", "#FDE68A", "#E11D48", "#FFFBEB", "#C99A49"];
  return {
    id: i,
    x: Math.round(Math.cos(rad) * dist),
    y: Math.round(Math.sin(rad) * dist) - 18,
    color: colors[i % colors.length],
    size: i % 2 === 0 ? 6 : 4,
    rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 14),
  };
});

function UmbrellaBearerIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 64 88" fill="currentColor" className={className}>
      <path d="M8 24C14 10 30 6 44 10C52 12 58 18 60 24C55 22 51 22 47 25C43 22 39 22 34 25C30 22 25 22 21 25C17 22 12 22 8 24Z" />
      <circle cx="34" cy="7" r="2.5" />
      <line x1="12" y1="24" x2="12" y2="29" stroke="currentColor" strokeWidth="1.4" />
      <line x1="34" y1="25" x2="34" y2="30" stroke="currentColor" strokeWidth="1.4" />
      <line x1="56" y1="24" x2="56" y2="29" stroke="currentColor" strokeWidth="1.4" />
      <line x1="34" y1="24" x2="34" y2="66" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="24" cy="41" r="5" />
      <path d="M19 39C20 35 28 35 29 39Z" />
      <path d="M18 48C18 46 21 45 24 45C27 45 30 46 31 49L34 52L32 55L28 53V68L31 83H26L23 70L20 83H15L18 67V48Z" />
    </svg>
  );
}

function NadaswaramPlayerIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 64 88" fill="currentColor" className={className}>
      <circle cx="24" cy="27" r="5.5" />
      <path d="M18 25C19 20 29 20 30 25Z" />
      <path d="M29 29L54 17L58 24L30 33Z" />
      <path d="M17 36C17 34 21 33 25 33C29 33 32 35 35 33L42 28L44 31L35 39L32 58L36 83H30L25 63L21 83H15L18 57L17 36Z" />
      <path d="M17 38C12 43 11 52 14 59L19 56Z" opacity="0.8" />
    </svg>
  );
}

function DholPlayerIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 72 88" fill="currentColor" className={className}>
      <circle cx="34" cy="24" r="5.8" />
      <path d="M27 22C29 16 40 16 41 22Z" />
      <path d="M25 34L15 24L18 21L28 31Z" />
      <path d="M43 34L54 24L51 21L40 31Z" />
      <line x1="16" y1="22" x2="21" y2="39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="53" y1="22" x2="48" y2="39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 32H42L44 58L49 83H43L36 63L29 83H22L26 58Z" />
      <rect
        x="19"
        y="40"
        width="32"
        height="18"
        rx="4"
        transform="rotate(-8 35 49)"
        className="text-[#FFF3D1]"
      />
      <path
        d="M23 42L29 56L35 41L41 55L47 40"
        fill="none"
        stroke="#3A0C15"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function JoyfulDancerIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 64 88" fill="currentColor" className={className}>
      <circle cx="32" cy="24" r="5.5" />
      <path d="M26 33L13 18L17 14L29 29Z" />
      <path d="M38 33L51 18L47 14L35 29Z" />
      <path d="M25 31H39L42 57L22 57Z" />
      <path d="M25 56L19 71L25 83H30L26 71L31 58Z" />
      <path d="M38 56L46 69L42 83H37L40 70L34 58Z" />
    </svg>
  );
}

function GracefulDancerIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 64 88" fill="currentColor" className={className}>
      <circle cx="31" cy="24" r="5.2" />
      <circle cx="37" cy="25" r="2.6" />
      <path d="M26 33L14 20L17 17L29 30Z" />
      <path d="M36 33L51 28L52 32L37 37Z" />
      <path d="M26 31H36L38 48L50 81H14L24 48Z" />
    </svg>
  );
}

const bandMembers = [
  { id: "umbrella", Component: UmbrellaBearerIcon, delay: 0, bounce: -4, tilt: [-2, 2] },
  { id: "nadaswaram", Component: NadaswaramPlayerIcon, delay: 0.15, bounce: -6, tilt: [-3, 3], hasNotes: true },
  { id: "dancer1", Component: JoyfulDancerIcon, delay: 0.08, bounce: -9, tilt: [-5, 5] },
  { id: "dhol", Component: DholPlayerIcon, delay: 0.22, bounce: -7, tilt: [-4, 4], hasNotes: true },
  { id: "dancer2", Component: GracefulDancerIcon, delay: 0.12, bounce: -8, tilt: [-5, 5] },
];

export default function CelebrationFooter() {
  const [burstKey, setBurstKey] = useState(0);
  const [isCheering, setIsCheering] = useState(false);

  const handleCheer = () => {
    setBurstKey((k) => k + 1);
    setIsCheering(true);
    window.setTimeout(() => setIsCheering(false), 1400);
  };

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      // Enters smoothly right after the wax seal finishes opening
      transition={{ delay: 1.45, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 select-none overflow-x-clip"
    >
      {/* Soft gradient backdrop so silhouettes pop cleanly over both maroon and ivory cards */}
      <div className="relative bg-gradient-to-t from-[#160307]/95 via-[#21050A]/75 to-transparent pt-7 pb-1.5">
        {/* Sparkle burst above the band when tapped */}
        <AnimatePresence>
          {burstKey > 0 && (
            <div
              key={burstKey}
              className="pointer-events-none absolute bottom-10 left-1/2 z-40"
            >
              {cheerBurstParticles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4, rotate: 0 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    opacity: [1, 1, 0],
                    scale: [0.5, 1.15, 0.3],
                    rotate: p.rotate,
                  }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                  }}
                  className="absolute rounded-full shadow-[0_0_8px_rgba(245,158,11,0.75)]"
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Tappable Wedding Band moving smoothly left and right */}
        <motion.button
          type="button"
          onClick={handleCheer}
          aria-label="Tap the wedding band to cheer"
          animate={{ x: ["-12%", "12%", "-12%"] }}
          transition={{
            duration: isCheering ? 3.2 : 7.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-auto relative mx-auto flex items-end justify-center gap-2.5 sm:gap-6 px-4 cursor-pointer focus:outline-none"
        >
          {bandMembers.map(({ id, Component, delay, bounce, tilt, hasNotes }) => (
            <div key={id} className="relative flex flex-col items-center">
              {hasNotes && (
                <motion.div
                  animate={{
                    y: [0, -18, -28],
                    x: [0, 6, -4],
                    opacity: [0, 0.9, 0],
                    scale: [0.65, 1, 0.75],
                  }}
                  transition={{
                    duration: isCheering ? 1.0 : 2.0,
                    delay,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="pointer-events-none absolute -top-4 right-0 text-[#FFE5A0]"
                >
                  <Music className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </motion.div>
              )}

              <motion.div
                animate={{
                  y: [0, isCheering ? bounce * 1.45 : bounce, 0],
                  rotate: [tilt[0], tilt[1], tilt[0]],
                }}
                transition={{
                  duration: isCheering ? 0.35 : 0.7,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-gold drop-shadow-[0_2px_10px_rgba(201,154,73,0.45)]"
              >
                <Component className="h-11 w-9 sm:h-14 sm:w-12" />
              </motion.div>
            </div>
          ))}
        </motion.button>

        {/* Thin golden horizon base line */}
        <div className="mx-auto mt-0.5 h-0.5 max-w-3xl bg-gradient-to-r from-transparent via-gold/75 to-transparent" />
      </div>
    </motion.div>
  );
}