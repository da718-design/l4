import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

export function VideoPlayer({
  src,
  vertical = false,
  className = "",
  playRequest = 0,
}: {
  src: string;
  vertical?: boolean;
  className?: string;
  playRequest?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    ref.current?.play();
  };

  useEffect(() => {
    if (playRequest > 0) start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playRequest]);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-foreground/5 ${
        vertical ? "aspect-[9/16]" : "aspect-video"
      } ${className}`}
    >
      <video
        ref={ref}
        src={`${src}#t=0.5`}
        preload="metadata"
        playsInline
        controls={playing}
        onEnded={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      {!playing && (
        <button
          type="button"
          onClick={start}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-foreground/10 transition-colors hover:bg-foreground/20"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-brand text-primary-foreground shadow-elegant transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-6 w-6" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}