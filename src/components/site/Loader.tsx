import { useEffect, useState, type ReactNode } from "react";
import { LogoMark } from "./Logo";

export function Loader({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const done = () => {
      // small delay so the reveal feels intentional
      setTimeout(() => setLoading(false), 500);
    };
    if (document.readyState === "complete") {
      done();
      return;
    }
    window.addEventListener("load", done);
    // safety fallback in case the load event was missed
    const fallback = setTimeout(() => setLoading(false), 3000);
    return () => {
      window.removeEventListener("load", done);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background">
          <div className="relative flex items-center justify-center">
            <div className="loader-spinner h-16 w-16" />
            <LogoMark className="absolute h-7 w-7" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
            Loading
          </p>
        </div>
      )}
      <div className={loading ? "content-loading" : "content-ready"}>{children}</div>
    </>
  );
}
