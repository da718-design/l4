import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <div className="flex items-center justify-center gap-3">
          <LogoMark className="h-10 w-10" />
          <p className="font-display text-2xl font-extrabold">
            DAW<span className="text-gradient"> Motion</span>
          </p>
        </div>
        <p className="mt-5 text-base font-semibold text-foreground">
          Cinematic edits, crafted frame by frame.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          DAW Motion is a professional video editor and storyteller helping brands and creators turn
          raw footage into scroll-stopping shorts and immersive long-form films. Every cut is built
          around story, pacing and emotion — never effects for their own sake.
        </p>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} DAW Motion. All rights reserved.
      </div>
    </footer>
  );
}
