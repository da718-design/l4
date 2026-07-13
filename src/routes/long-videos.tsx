import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";

import { YouTubeCard } from "@/components/site/YouTubeCard";
import { channelVideosQuery } from "@/lib/youtube-query";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/long-videos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(channelVideosQuery),
  head: () => ({
    meta: [
      { title: "Long Videos — DAW Motion" },
      {
        name: "description",
        content:
          "Long-form video editing portfolio: YouTube videos, documentaries, commercials and films edited by DAW Motion.",
      },
      { property: "og:title", content: "Long Videos — DAW Motion" },
      {
        property: "og:description",
        content: "Documentaries, commercials and long-form YouTube edits by DAW Motion.",
      },
    ],
  }),
  component: LongVideosPage,
});

function LongVideosPage() {
  const { data: videos } = useSuspenseQuery(channelVideosQuery);
  return (
    <main className="px-4 pb-24 pt-36">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          hash="work"
          className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <Reveal>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-gradient">Portfolio</p>
          <h1 className="mt-2 text-5xl font-extrabold tracking-tight">Long Videos</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            YouTube videos, documentaries, commercials and films — synced live from the channel.
          </p>
        </Reveal>
        {videos.long.length === 0 ? (
          <p className="mt-12 text-muted-foreground">
            {videos.error ? "Videos are syncing — check back shortly." : "No long-form videos yet."}
          </p>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {videos.long.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 100}>
                <YouTubeCard video={v} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
