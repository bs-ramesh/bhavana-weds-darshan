import { Volume2, VolumeX } from "lucide-react";

export default function MusicToggle({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-maroon text-ivory shadow-lg transition hover:scale-105 cursor-pointer"
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 text-gold" />
      ) : (
        <VolumeX className="h-5 w-5 text-ivory/70" />
      )}
    </button>
  );
}