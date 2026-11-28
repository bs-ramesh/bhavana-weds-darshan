import { motion } from "framer-motion";
import {
  Calendar,
  CalendarPlus,
  Clock,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

function buildGoogleCalendarUrl(event, couple) {
  const title = `${couple.bride} & ${couple.groom} — ${event.title}`;
  const details = `Wedding celebration of ${couple.bride} & ${couple.groom}. Attire: ${event.dressCode}.`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${event.startIso}/${event.endIso}`,
    details,
    location: event.venue,
    ctz: "Asia/Kolkata",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function OrnateDivider() {
  return (
    <div className="my-6 flex items-center justify-center gap-3">
      <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-gold/80" />
      <span className="h-2 w-2 rotate-45 border border-gold bg-gold/25" />
      <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-gold/80" />
    </div>
  );
}

const revealUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function MainInvitation() {
  const { couple, invitation, events } = weddingConfig;

  return (
    <section
      id="invitation"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#21050A] via-[#3A0C15] to-[#21050A] py-16 sm:py-24 px-4 sm:px-6"
    >
      {/* Subtle gold divider line blending Save the Date into Main Invitation */}
      <div className="pointer-events-none absolute inset-x-12 sm:inset-x-24 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent" />

      {/* Warm champagne-gold ambient glow behind the cards */}
      <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[440px] w-full max-w-2xl rounded-full bg-gold/12 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Formal Ivory Wedding Invitation Card */}
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mx-auto max-w-2xl rounded-3xl border border-gold/70 bg-gradient-to-b from-[#FFFDF9] via-ivory to-[#F8F1E3] px-6 py-10 sm:px-12 sm:py-14 text-center text-ink shadow-[0_24px_65px_rgba(0,0,0,0.55)]"
        >
          {/* Inner delicate gold frame */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/35" />

          {/* Auspicious Opening */}
          <p className="font-royal text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-maroon">
            {invitation.auspiciousLine}
          </p>

          <OrnateDivider />

          <p className="mx-auto max-w-md font-serif italic text-sm sm:text-base leading-relaxed text-ink/80">
            {invitation.hostIntro}
          </p>

          {/* Bride & Parents */}
          <div className="mt-8">
            <h2 className="font-script text-5xl sm:text-6xl text-maroon leading-tight px-2">
              {invitation.brideFullName}
            </h2>
            <p className="mt-2 text-xs sm:text-sm tracking-wide text-ink/75">
              {invitation.brideParents}
            </p>
          </div>

          {/* Connecting "with" Ornament */}
          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="font-serif italic text-lg text-gold">with</span>
            <span className="h-px w-10 bg-gold/60" />
          </div>

          {/* Groom & Parents */}
          <div>
            <h2 className="font-script text-5xl sm:text-6xl text-maroon leading-tight px-2">
              {invitation.groomFullName}
            </h2>
            <p className="mt-2 text-xs sm:text-sm tracking-wide text-ink/75">
              {invitation.groomParents}
            </p>
          </div>

          <OrnateDivider />

          {/* Warm Blessing / Closing Note */}
          <p className="mx-auto max-w-lg text-xs sm:text-sm leading-relaxed text-ink/75">
            {invitation.closingNote}
          </p>
        </motion.div>

        {/* Ceremony Schedule Header (sits directly on the royal maroon backdrop) */}
        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 sm:mt-20 text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold font-semibold">
            Wedding Celebrations
          </p>
          <h3 className="mt-2 font-royal text-2xl sm:text-3xl font-semibold uppercase tracking-[0.18em] bg-gradient-to-b from-[#FFF6DC] via-[#E8C478] to-gold bg-clip-text text-transparent">
            Ceremony Details
          </h3>
          <OrnateDivider />
        </motion.div>

        {/* Ivory Event Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.12 }}
              className="relative flex flex-col justify-between rounded-3xl border border-gold/65 bg-gradient-to-b from-[#FFFDF9] via-ivory to-[#F7EFE0] p-6 sm:p-8 text-ink shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              {/* Subtle top highlight bar */}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon">
                    <Sparkles className="h-3 w-3 text-gold" />
                    Event 0{index + 1}
                  </span>
                </div>

                <h4 className="mt-4 font-royal text-xl sm:text-2xl font-semibold tracking-wider text-maroon">
                  {event.title}
                </h4>
                {event.subtitle && (
                  <p className="mt-1 font-serif italic text-xs sm:text-sm text-ink/70">
                    {event.subtitle}
                  </p>
                )}

                <div className="my-5 h-px w-full bg-gold/25" />

                {/* Date, Time, Venue & Attire */}
                <ul className="space-y-3.5 text-sm text-ink/85">
                  <li className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span className="font-medium">{event.date}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{event.time}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{event.venue}</span>
                  </li>
                </ul>

                {event.dressCode && (
                  <p className="mt-4 inline-block rounded-lg bg-maroon/5 px-3 py-1.5 text-xs text-maroon/90">
                    <span className="font-semibold">Attire:</span> {event.dressCode}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-maroon px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-ivory shadow-sm transition hover:bg-[#52131E]"
                >
                  <Navigation className="h-3.5 w-3.5 text-gold" />
                  Directions
                </a>
                <a
                  href={buildGoogleCalendarUrl(event, couple)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-gold/80 bg-white px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-maroon transition hover:bg-gold/15"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-gold" />
                  Save Date
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}