import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Clapperboard, Scissors, Sparkles, Mail, Instagram, Youtube, Linkedin } from "lucide-react";

import heroPoster from "@/assets/hero-poster.jpg";
import { showreel } from "@/data/videos";
import { YouTubeCard } from "@/components/site/YouTubeCard";
import { channelVideosQuery } from "@/lib/youtube-query";
import { VideoPlayer } from "@/components/site/VideoPlayer";
import { Reveal } from "@/components/site/Reveal";
import { LogoMark } from "@/components/site/Logo";
import { Send } from "lucide-react";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(channelVideosQuery),
  component: Index,
});

const services = [
  {
    icon: Scissors,
    title: "Video Editing",
    text: "Basic editing, cuts, pacing and storytelling — turning raw footage into a clean, compelling final cut.",
  },
  {
    icon: Clapperboard,
    title: "Long-form to Short-form Conversion",
    text: "Transforming YouTube videos, podcasts and interviews into engaging short clips built for Reels, TikTok and Shorts.",
  },
  {
    icon: Sparkles,
    title: "Motion Graphics",
    text: "Custom graphics, titles and animations that elevate both short and long videos.",
  },
];

const workflow = [
  { step: "01", title: "Raw Footage Review", text: "Every clip is logged, selected and organized before a single cut is made." },
  { step: "02", title: "Story Planning", text: "Structure, hooks and emotional beats are mapped into a clear narrative arc." },
  { step: "03", title: "Editing & Pacing", text: "The story is assembled cut by cut, with rhythm and retention front of mind." },
  { step: "04", title: "Motion Graphics & VFX", text: "Titles, transitions and visual effects add polish and personality." },
  { step: "05", title: "Sound Improvement", text: "Dialogue cleanup, sound design and music mixing bring the edit to life." },
  { step: "06", title: "Final Delivery", text: "Optimized exports for every platform, with revisions until it's right." },
];

const testimonials = [
  {
    name: "Tadesse Sintayehu",
    project: "YouTube Documentary",
    quote:
      "DAW Motion turned 40 hours of footage into a story our audience actually finished. Retention went up 32% on the first upload.",
  },
  {
    name: "hasen mohammed",
    project: "Short-form Content Package",
    quote:
      "The Reels he cut from our podcast consistently outperform everything we made in-house. Fast, reliable and genuinely creative.",
  },
  {
    name: "Birhanu Tilahun",
    project: "Brand Commercial",
    quote:
      "Premium taste and razor-sharp pacing. The commercial felt like it came from a big-budget agency.",
  },
];

function Index() {
  const [category, setCategory] = useState<"long" | "short">("long");
  const { data: videos } = useSuspenseQuery(channelVideosQuery);
  return (
    <main className="overflow-x-clip">
      {/* Hero */}
      <section className="relative px-4 pb-20 pt-36 sm:pt-44">
        {/* Cinematic full-width background */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
          <div className="hero-backdrop absolute inset-0" />
          <div className="hero-grid absolute inset-0" />
        </div>
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="animate-hero flex items-center gap-3">
                <LogoMark className="h-12 w-12" />
                <p className="font-display text-lg font-extrabold tracking-tight">
                  DAW<span className="text-gradient"> Motion</span>
                </p>
              </div>
              <h1
                className="animate-hero mt-4 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl"
                style={{ animationDelay: "120ms" }}
              >
                Video Editor <span className="text-gradient">·</span> Storyteller
              </h1>
              <p
                className="animate-hero mt-6 max-w-md text-lg leading-relaxed text-muted-foreground"
                style={{ animationDelay: "240ms" }}
              >
                I craft cinematic edits that hold attention — from long-form documentaries to
                scroll-stopping shorts. Every frame earns its place.
              </p>
              <div className="animate-hero mt-8 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-bold text-primary-foreground shadow-elegant transition-transform duration-200 hover:scale-105"
                >
                  View My Work <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold transition-colors hover:bg-muted"
                >
                  Get in Touch
                </a>
              </div>
            </div>
            <div className="animate-hero" style={{ animationDelay: "300ms" }}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-brand opacity-20 blur-2xl" aria-hidden />
                <div className="relative overflow-hidden rounded-3xl border border-border shadow-elegant">
                  <img
                    src={heroPoster}
                    alt="DAW Motion showreel preview"
                    width={1600}
                    height={900}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <VideoPlayer src={showreel} className="relative rounded-3xl" />
                </div>
                <p className="mt-3 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Featured Showreel · 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work showcase */}
      <section id="work" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-gradient">Creative Showcase</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight">Selected Work</h2>

          </Reveal>

          {/* Category switcher */}
          <Reveal className="mt-8">
            <div className="inline-flex rounded-full border border-border bg-card p-1 shadow-elegant">
              {([
                { key: "long", label: "Long Videos" },
                { key: "short", label: "Short Videos" },
              ] as const).map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setCategory(c.key)}
                  aria-pressed={category === c.key}
                  className={`rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 ${
                    category === c.key
                      ? "bg-gradient-brand text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>

          {category === "long" ? (
            <div key="long" className="animate-hero">
              <p className="mt-8 max-w-lg text-muted-foreground">
                YouTube videos, documentaries, commercials and films — long-form stories built to keep people watching.
              </p>
              {videos.long.length === 0 ? (
                <p className="mt-8 text-sm text-muted-foreground">
                  {videos.error ? "Videos are syncing — check back shortly." : "No long-form videos yet."}
                </p>
              ) : (
                <div className="mt-8 grid gap-8 md:grid-cols-3">
                  {videos.long.slice(0, 3).map((v, i) => (
                    <Reveal key={v.id} delay={i * 120}>
                      <YouTubeCard video={v} />
                    </Reveal>
                  ))}
                </div>
              )}
              <div className="mt-10 text-center">
                <Link
                  to="/long-videos"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold shadow-elegant transition-transform duration-200 hover:scale-105"
                >
                  More Long Videos <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div key="short" className="animate-hero">
              <p className="mt-8 max-w-lg text-muted-foreground">
                TikToks, Instagram Reels and YouTube Shorts — vertical edits engineered for the first three seconds.
              </p>
              {videos.short.length === 0 ? (
                <p className="mt-8 text-sm text-muted-foreground">
                  {videos.error ? "Videos are syncing — check back shortly." : "No shorts yet."}
                </p>
              ) : (
                <div className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
                  {videos.short.slice(0, 3).map((v, i) => (
                    <Reveal key={v.id} delay={i * 120}>
                      <YouTubeCard video={v} vertical />
                    </Reveal>
                  ))}
                </div>
              )}
              <div className="mt-10 text-center">
                <Link
                  to="/short-videos"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-bold shadow-elegant transition-transform duration-200 hover:scale-105"
                >
                  More Short Videos <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-4 py-20">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-border bg-card/70 p-8 shadow-elegant sm:p-14">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gradient">About Me</p>
              <h2 className="mt-2 text-4xl font-extrabold tracking-tight">Editing is storytelling with rhythm.</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                I'm the editor behind DAW Motion. My style blends cinematic pacing with modern,
                retention-driven cutting — every edit starts with the story, not the effects.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                My creative process is built on structure: I find the emotional spine of the footage,
                plan the beats, then cut until the pacing feels inevitable. Sound design and motion
                graphics come last, as amplifiers — never as decoration.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <div className="grid gap-4">
                <div className="rounded-2xl bg-muted p-6">
                  {/*<p className="font-display text-3xl font-extrabold text-gradient">5+ years</p>*/}
                  <p className="mt-1 text-sm font-semibold text-muted-foreground">
                    Editing for creators, brands and agencies across YouTube, TikTok and broadcast.
                  </p>
                </div>
                <div className="rounded-2xl bg-muted p-6">
                  <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Technical skills</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Premiere Pro", "After Effects", "DaVinci Resolve", "Audition", "CapCut", "Color Grading", "Sound Design", "Motion Graphics"].map((s) => (
                      <span key={s} className="rounded-full bg-card px-3 py-1 text-xs font-bold shadow-sm">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gradient">Services</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight">What I can do for you</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 130}>
                <div className="h-full rounded-3xl border border-border bg-card p-8 shadow-elegant transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand text-primary-foreground">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="process" className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gradient">Workflow</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight">From raw footage to final cut</h2>
          </Reveal>
          <div className="relative mt-14">
            <div className="absolute left-6 top-0 h-full w-px bg-gradient-brand opacity-40 sm:left-1/2" aria-hidden />
            <div className="space-y-10">
              {workflow.map((w, i) => (
                <Reveal key={w.step} delay={i * 80}>
                  <div
                    className={`relative pl-16 sm:w-1/2 ${
                      i % 2 ? "sm:ml-auto sm:pl-10" : "sm:pl-0 sm:pr-10 sm:text-right"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-brand font-display text-sm font-extrabold text-primary-foreground shadow-elegant ${
                        i % 2 ? "sm:-left-6" : "sm:left-auto sm:-right-6"
                      }`}
                    >
                      {w.step}
                    </span>
                    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                      <h3 className="font-extrabold">{w.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gradient">Testimonials</p>
            <h2 className="mt-2 text-4xl font-extrabold tracking-tight">What clients say</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 130}>
                <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-elegant">
                  <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border pt-4">
                    <p className="font-extrabold">{t.name}</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-gradient">{t.project}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 py-20 pb-28">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-brand p-10 text-center text-primary-foreground shadow-elegant sm:p-16">
              <h2 className="text-4xl font-extrabold tracking-tight">Let's make something worth watching.</h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed opacity-90">
                Available for freelance projects and long-term collaborations. Reach out directly —
                I reply within 24 hours.
              </p>
              <div className="mt-8 flex justify-center gap-4">
              <a
              href="https://t.me/Dawmotion718"
              target="_blank"
              rel="noreferrer"
              aria-label="telegram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:bg-primary-foreground/15"
              >
              <Send className="h-5 w-5" />
              </a>
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-widest opacity-80">
                Based worldwide · Working remotely · @dawmotion everywhere
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
