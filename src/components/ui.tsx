import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { cn } from "../utils/cn";
import { CONTACT } from "../data";

/* ------------------------------- Reveal ------------------------------- */

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const Component = Tag as ElementType;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}

/* ------------------------------ SectionHead ------------------------------ */

export function SectionHead({
  eyebrow,
  index,
  title,
  copy,
  align = "left",
  className,
}: {
  eyebrow: string;
  index?: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div className={cn("mb-5 flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="inline-flex h-[18px] items-center rounded-[5px] border border-brand-500/25 bg-brand-500/10 px-1.5 font-mono text-[9px] font-medium tracking-[0.14em] text-brand-300">
          {index ?? "360"}
        </span>
        <span className="eyebrow">{eyebrow}</span>
        <span className="h-px w-8 bg-gradient-to-r from-white/25 to-transparent" />
      </div>
      <h2 className="h2 text-balance">{title}</h2>
      {copy && <p className="lead mt-5 max-w-2xl">{copy}</p>}
    </div>
  );
}

/* ------------------------------ Brand icons ------------------------------ */

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("h-[18px] w-[18px]", className)} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.168-.009-.362-.01-.556-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cn("h-[18px] w-[18px]", className)} aria-hidden="true">
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("h-[17px] w-[17px]", className)} aria-hidden="true">
      <path d="M16.6 5.82A5.6 5.6 0 0 1 15.3 2h-3.1v13.1a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12V9.5a5.8 5.8 0 1 0 4.92 5.73V8.9a8.7 8.7 0 0 0 5.1 1.64V7.44a5.6 5.6 0 0 1-3.8-1.62z" />
    </svg>
  );
}

export function SocialLinks({
  size = "md",
  className,
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const dim = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const icon = size === "sm" ? "h-[14px] w-[14px]" : "h-4 w-4";
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <a
        href={CONTACT.instagramUrl}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Instagram de EBMG 360 Digital"
        className={cn(
          "inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-silver-400 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white",
          dim
        )}
      >
        <InstagramIcon className={icon} />
      </a>
      <a
        href={CONTACT.tiktokUrl}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="TikTok de EBMG 360 Digital"
        className={cn(
          "inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-silver-400 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white",
          dim
        )}
      >
        <TikTokIcon className={icon} />
      </a>
    </div>
  );
}

/* ------------------------------ Copy button ------------------------------ */

export function CopyButton({
  text,
  label = "Copiar",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-silver-300 transition hover:border-ice-400/40 hover:text-white",
        copied && "border-mint-400/40 text-mint-400",
        className
      )}
      aria-live="polite"
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
      {copied ? "Copiado" : label}
    </button>
  );
}

export function ArrowLink({
  children,
  className,
  href,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}) {
  const inner = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ice-400 transition-transform duration-300 group-hover:scale-x-100" />
      </span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
        className={cn("group inline-flex items-center gap-1.5 text-[12px] font-semibold text-ice-300 transition hover:text-white", className)}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cn("group inline-flex items-center gap-1.5 text-[12px] font-semibold text-ice-300 transition hover:text-white", className)}>
      {inner}
    </button>
  );
}

/* ------------------------------ Ambient background ------------------------------ */

export function AmbientGlow({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <div className="absolute -left-[15%] top-[10%] h-[420px] w-[420px] rounded-full bg-brand-600/20 blur-[130px]" />
      <div className="absolute right-[5%] top-0 h-[330px] w-[330px] rounded-full bg-ice-500/10 blur-[120px]" />
    </div>
  );
}
