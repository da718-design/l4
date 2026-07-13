import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";

import { YouTubeCard } from "@/components/site/YouTubeCard";
import { channelVideosQuery } from "@/lib/youtube-query";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/short-videos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(channelVideosQuery),
  head: () => ({
    meta: [
      { title: "Short Videos — DAW Motion" },
      {
        name: "description",
        content:
          "Short-form video editing portfolio: TikToks, Instagram Reels and YouTube Shorts edited by DAW Motion.",
      },
      { property: "og:title", content: "Short Videos — DAW Motion" },
      {
        property: "og:description",
        content: "Reels, TikTok edits and Shorts engineered for retention by DAW Motion.",
      },
    ],
  }),
  component: ShortVideosPage,
});

function ShortVideosPage() {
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
          <h1 className="mt-2 text-5xl font-extrabold tracking-tight">Short Videos</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            YouTube Shorts synced live from the channel — vertical edits built to hook fast.
          </p>
        </Reveal>
        {videos.short.length === 0 ? (
          <p className="mt-12 text-muted-foreground">
            {videos.error ? "Videos are syncing — check back shortly." : "No shorts yet."}
          </p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {videos.short.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 100}>
                <YouTubeCard video={v} vertical />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
