import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoProject } from "@/data/videos";
import { VideoPlayer } from "./VideoPlayer";

export function ProjectCard({ project, vertical = false }: { project: VideoProject; vertical?: boolean }) {
  const [playRequest, setPlayRequest] = useState(0);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-elegant transition-transform duration-300 hover:-translate-y-1">
      <VideoPlayer src={project.src} vertical={vertical} className="rounded-b-none" playRequest={playRequest} />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gradient">{project.category}</p>
          <h3 className="mt-1 text-xl font-extrabold">{project.title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <p className="text-xs font-semibold text-muted-foreground">
          <span className="font-bold text-foreground">Editing style: </span>
          {project.style}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tools.map((t) => (
            <span key={t} className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-secondary-foreground">
              {t}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlayRequest((n) => n + 1)}
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
        >
          <Play className="h-4 w-4" fill="currentColor" /> Watch
        </button>
      </div>
    </article>
  );
}