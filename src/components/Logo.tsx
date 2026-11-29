import { useId } from "react";
import { cn } from "../utils/cn";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  showDigital?: boolean;
};

const SCALE = {
  sm: {
    word: "text-[21px]",
    digital: "text-[5.5px] tracking-[0.46em]",
    ring: "-inset-x-[5px] -inset-y-[4px]",
    gap: "gap-[3px]",
    offset: "ml-[2px]",
    digitalTop: "mt-[2px]",
  },
  md: {
    word: "text-[27px]",
    digital: "text-[7px] tracking-[0.46em]",
    ring: "-inset-x-[6px] -inset-y-[5px]",
    gap: "gap-[3px]",
    offset: "ml-[3px]",
    digitalTop: "mt-[3px]",
  },
  lg: {
    word: "text-[42px] sm:text-[52px]",
    digital: "text-[9px] sm:text-[11px] tracking-[0.5em]",
    ring: "-inset-x-[10px] -inset-y-[8px]",
    gap: "gap-[4px]",
    offset: "ml-[5px]",
    digitalTop: "mt-[5px]",
  },
};

export function Logo({ size = "md", className, showDigital = true }: LogoProps) {
  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9]/g, "");
  const scale = SCALE[size];

  return (
    <div
      className={cn("inline-flex select-none flex-col items-center leading-none", className)}
      aria-label="EBMG 360 Digital"
    >
      <div className={cn("flex items-baseline", scale.gap)}>
        <span
          className={cn(
            "font-display font-bold tracking-[-0.075em] text-chrome",
            scale.word
          )}
        >
          EBMG
        </span>
        <span className={cn("relative inline-flex items-center", scale.offset)}>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 58"
            fill="none"
            preserveAspectRatio="none"
            className={cn("pointer-events-none absolute z-0 overflow-visible", scale.ring)}
          >
            <defs>
              <linearGradient id={`${id}-arc`} x1="0" y1="0" x2="100" y2="58" gradientUnits="userSpaceOnUse">
                <stop stopColor="#54E3FF" />
                <stop offset="0.5" stopColor="#2E8CFF" stopOpacity="0.7" />
                <stop offset="1" stopColor="#1F6FFF" />
              </linearGradient>
            </defs>
            <path
              d="M71 5.5C85 8.8 96 17.5 97 29c1 11.6-11.6 20.8-30 23.1C48.5 54.5 28.5 51 15 42.5 3 35 1 24 10 15.5 16.6 9.2 28 5.5 41 4.4"
              stroke={`url(#${id}-arc)`}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M83 2.2 96.2 3.6 89.9 15.6"
              stroke={`url(#${id}-arc)`}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="relative z-10 px-[4px] font-display font-bold italic tracking-[-0.055em] text-gradient-blue">
            360
          </span>
        </span>
      </div>
      {showDigital && (
        <span
          className={cn(
            "font-sans font-medium uppercase text-silver-400/85",
            scale.digital,
            scale.digitalTop
          )}
        >
          Digital
        </span>
      )}
    </div>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[radial-gradient(circle_at_30%_20%,#1c4b8f,#07111d_70%)]",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-full w-full">
        <defs>
          <linearGradient id="markChrome" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#93aec9" />
          </linearGradient>
          <linearGradient id="markBlue" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#54E3FF" />
            <stop offset="1" stopColor="#1F6FFF" />
          </linearGradient>
        </defs>
        <path d="M8 11h10v4h-6v3h5v4h-5v3h6v4H8z" fill="url(#markChrome)" />
        <path d="M8 11h4.4v18H8z" fill="url(#markBlue)" opacity=".85" />
        <text x="26" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="url(#markBlue)" fontFamily="Space Grotesk, sans-serif">
          360
        </text>
        <path d="M31 10c2.8 2.2 4.5 5.6 4.5 9" stroke="#54E3FF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}
