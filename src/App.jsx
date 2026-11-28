import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import EnvelopeIntro from "./components/EnvelopeIntro";
import SaveTheDate from "./components/SaveTheDate";
import MainInvitation from "./components/MainInvitation";
import CelebrationFooter from "./components/CelebrationFooter";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const bgmSrc = `${import.meta.env.BASE_URL}audio/bgm.mp3`;

  const handleOpen = () => {
    setIsOpened(true);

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
    <div className={!isOpened ? "h-screen overflow-hidden bg-[#21050A]" : "min-h-screen bg-[#21050A]"}>
      <audio ref={audioRef} src={bgmSrc} loop preload="auto" />

      <AnimatePresence>
        {!isOpened && <EnvelopeIntro onOpen={handleOpen} />}
      </AnimatePresence>

      {isOpened && (
        <main className="pb-24">
          <SaveTheDate />
          <MainInvitation />
        </main>
      )}

      {isOpened && <CelebrationFooter />}
      {isOpened && <MusicToggle isPlaying={isPlaying} onToggle={toggleMusic} />}
    </div>
  );
}