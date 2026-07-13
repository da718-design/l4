import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const sections = [
  { label: "Work", hash: "work" },
  { label: "About", hash: "about" },
  { label: "Services", hash: "services" },
  { label: "Process", hash: "process" },
 ];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        className={`mx-auto flex max-w-4xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${
          scrolled ? "glass border-border shadow-elegant" : "border-transparent"
        }`}
      >
        <Logo onClick={() => setOpen(false)} markClassName="h-8 w-8" />

        <div className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <Link
              key={s.hash}
              to="/"
              hash={s.hash}
              className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {s.label}
            </Link>
          ))}
          <Link
            to="/"
            hash="contact"
            className="ml-2 rounded-full bg-gradient-brand px-4 py-1.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-105"
          >
            Hire Me
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="glass mx-auto mt-2 max-w-4xl rounded-3xl border border-border p-3 shadow-elegant md:hidden">
          {sections.map((s) => (
            <Link
              key={s.hash}
              to="/"
              hash={s.hash}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {s.label}
            </Link>
          ))}
          <div className="mt-1 grid grid-cols-2 gap-2 border-t border-border pt-2">
            <Link
              to="/long-videos"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-muted px-4 py-2.5 text-center text-sm font-semibold"
            >
              Long Videos
            </Link>
            <Link
              to="/short-videos"
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-muted px-4 py-2.5 text-center text-sm font-semibold"
            >
              Short Videos
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
