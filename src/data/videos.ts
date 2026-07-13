export interface VideoProject {
  id: string;
  title: string;
  category: string;
  description: string;
  style: string;
  tools: string[];
  src: string;
}

const CDN = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample";

export const longVideos: VideoProject[] = [
  {
    id: "horizon-lines",
    title: "Horizon Lines",
    category: "YouTube Documentary",
    description:
      "A 20-minute travel documentary following a solo photographer across coastal landscapes, cut for emotional pacing and narrative flow.",
    style: "Slow-burn documentary pacing · warm cinematic grade · match cuts on movement",
    tools: ["Premiere Pro", "DaVinci Resolve", "Audition"],
    src: `${CDN}/Sintel.mp4`,
  },
  {
    id: "makers-hands",
    title: "The Maker's Hands",
    category: "Brand Documentary",
    description:
      "An intimate brand film for a craft workshop — built around close-ups, natural sound and a quiet, deliberate rhythm.",
    style: "Observational storytelling · sound-led editing · minimal music",
    tools: ["Premiere Pro", "DaVinci Resolve"],
    src: `${CDN}/ElephantsDream.mp4`,
  },
  {
    id: "ignite",
    title: "Ignite",
    category: "Commercial",
    description:
      "A 60-second product commercial with high-energy cuts, speed ramps and beat-synced transitions built for broadcast and web.",
    style: "Fast rhythmic cutting · speed ramps · bold title animations",
    tools: ["Premiere Pro", "After Effects"],
    src: `${CDN}/ForBiggerBlazes.mp4`,
  },
  {
    id: "city-in-motion",
    title: "City in Motion",
    category: "Short Film",
    description:
      "An urban short film blending timelapse, handheld sequences and a layered sound design into one continuous visual journey.",
    style: "Hybrid montage · seamless transitions · atmospheric grade",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
    src: `${CDN}/TearsOfSteel.mp4`,
  },
  {
    id: "open-road",
    title: "Open Road",
    category: "Automotive Commercial",
    description:
      "A cinematic automotive spot cut to feel like a road-trip memory — wide landscapes, engine sound design and a driving score.",
    style: "Cinematic wides · sound design driven · dynamic pacing",
    tools: ["Premiere Pro", "Audition"],
    src: `${CDN}/SubaruOutbackOnStreetAndDirt.mp4`,
  },
  {
    id: "big-picture",
    title: "The Big Picture",
    category: "YouTube Feature",
    description:
      "A long-form YouTube feature restructured from three hours of raw footage into a tight, retention-focused 15-minute story.",
    style: "Retention editing · chapter structure · motion-graphic inserts",
    tools: ["Premiere Pro", "After Effects"],
    src: `${CDN}/BigBuckBunny.mp4`,
  },
];

export const shortVideos: VideoProject[] = [
  {
    id: "pulse",
    title: "Pulse",
    category: "Instagram Reel",
    description:
      "A beat-synced fashion reel with whip transitions and kinetic captions, cut for maximum first-3-second retention.",
    style: "Beat-sync cuts · kinetic typography · vertical framing",
    tools: ["Premiere Pro", "After Effects"],
    src: `${CDN}/ForBiggerEscapes.mp4`,
  },
  {
    id: "hook-first",
    title: "Hook First",
    category: "TikTok Edit",
    description:
      "A viral-format talking-head edit: punch-ins, sound effects and animated captions that keep every second earning the next.",
    style: "Punch-in rhythm · SFX layering · animated captions",
    tools: ["Premiere Pro", "CapCut"],
    src: `${CDN}/ForBiggerFun.mp4`,
  },
  {
    id: "sixty-seconds",
    title: "Sixty Seconds",
    category: "YouTube Short",
    description:
      "A long-form podcast moment reframed and recut into a self-contained 60-second story with subtitles and b-roll.",
    style: "Long-to-short conversion · auto-reframe · subtitle design",
    tools: ["Premiere Pro", "After Effects"],
    src: `${CDN}/ForBiggerJoyrides.mp4`,
  },
  {
    id: "drop",
    title: "Drop",
    category: "Product Reel",
    description:
      "A product-launch teaser reel built on macro shots, light flares and a single escalating sound design build.",
    style: "Macro detail cuts · light-flare transitions · sound build",
    tools: ["Premiere Pro", "After Effects"],
    src: `${CDN}/ForBiggerMeltdowns.mp4`,
  },
  {
    id: "streetwear",
    title: "Streetwear",
    category: "TikTok Edit",
    description:
      "A streetwear lookbook edit with velocity ramps, camera-shake transitions and a gritty urban grade.",
    style: "Velocity ramps · shake transitions · urban grade",
    tools: ["Premiere Pro", "CapCut"],
    src: `${CDN}/WeAreGoingOnBullrun.mp4`,
  },
  {
    id: "one-take",
    title: "One Take",
    category: "Instagram Reel",
    description:
      "A faux one-take restaurant reel — invisible cuts stitched across twelve clips into what feels like a single move.",
    style: "Invisible cuts · seamless stitching · warm food grade",
    tools: ["Premiere Pro"],
    src: `${CDN}/WhatCarCanYouGetForAGrand.mp4`,
  },
];

export const showreel = `${CDN}/ForBiggerBlazes.mp4`;