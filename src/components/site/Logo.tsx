import { Link } from "@tanstack/react-router";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="DAW Motion logo"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="dawGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="oklch(0.66 0.19 35)" />
        <stop offset="1" stopColor="oklch(0.8 0.16 80)" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="13" fill="url(#dawGrad)" />
      {/* film shutter / play mark */}
      <path d="M20 16.5 L33 24 L20 31.5 Z" fill="oklch(0.99 0.005 85)" />
      <circle cx="24" cy="24" r="15.5" stroke="oklch(0.99 0.005 85)" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}

export function Logo({
  className = "",
  markClassName = "h-9 w-9",
  onClick,
}: {
  className?: string;
  markClassName?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="DAW Motion home"
    >
      <LogoMark className={markClassName} />
      <span className="font-display text-lg font-extrabold tracking-tight">
        DAW<span className="text-gradient"> Motion</span>
      </span>
    </Link>
  );
}
