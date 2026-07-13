import { useState } from "react";
import { Play } from "lucide-react";
import type { YouTubeVideo } from "@/lib/youtube.functions";

function formatDuration(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export function YouTubeCard({ video, vertical = false }: { video: YouTubeVideo; vertical?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-elegant transition-transform duration-300 hover:-translate-y-1">
      <div
        className={`group relative overflow-hidden bg-foreground/5 ${
          vertical ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title}`}
            className="absolute inset-0 flex items-center justify-center"
          >
            {video.thumbnail && (
              <img
                src={video.thumbnail}
                alt={video.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <span className="absolute inset-0 bg-foreground/10 transition-colors group-hover:bg-foreground/20" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-brand text-primary-foreground shadow-elegant transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 h-6 w-6" fill="currentColor" />
            </span>
            {video.duration > 0 && (
              <span className="absolute bottom-3 right-3 rounded-md bg-foreground/80 px-2 py-0.5 text-xs font-bold text-background">
                {formatDuration(video.duration)}
              </span>
            )}
          </button>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gradient">
            {video.isShort ? "Short" : "Long-form"}
          </p>
          <h3 className="mt-1 line-clamp-2 text-xl font-extrabold">{video.title}</h3>
        </div>
        {video.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {video.description}
          </p>
        )}
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
        >
          <Play className="h-4 w-4" fill="currentColor" /> Watch on YouTube
        </a>
      </div>
    </article>
  );
}
