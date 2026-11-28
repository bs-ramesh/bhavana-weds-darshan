import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { weddingConfig } from "./data/weddingConfig";
import EnvelopeIntro from "./components/EnvelopeIntro";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const bgmSrc = `${import.meta.env.BASE_URL}audio/bgm.mp3`;
  const { couple, displayDate, city } = weddingConfig;

  const handleOpen = () => {
    setIsOpened(true);

    // Must trigger play() directly inside the user click event for mobile browsers
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  return (
    <div className={!isOpened ? "h-screen overflow-hidden" : "min-h-screen bg-ivory"}>
      {/* Persistent audio element */}
      <audio ref={audioRef} src={bgmSrc} loop preload="auto" />

      {/* Welcome envelope overlay */}
      <AnimatePresence>
        {!isOpened && <EnvelopeIntro onOpen={handleOpen} />}
      </AnimatePresence>

      {/* Main invitation content (we will expand this next) */}
      <main className="min-h-screen flex items-center justify-center p-6 bg-ivory">
        <div className="max-w-md w-full text-center border border-gold/40 rounded-2xl p-10 shadow-sm bg-white/70">
          <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">
            {couple.tagline}
          </p>
          <h1 className="font-script text-6xl text-maroon my-4">
            {couple.bride} &amp; {couple.groom}
          </h1>
          <p className="font-serif text-lg text-ink">{displayDate}</p>
          <p className="text-sm text-ink/70 mt-1">{city}</p>
        </div>
      </main>

      {/* Floating mute/unmute button appears after opening */}
      {isOpened && <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />}
    </div>
  );
}