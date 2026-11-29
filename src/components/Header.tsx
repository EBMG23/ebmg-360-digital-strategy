import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS, wa, GENERAL_MESSAGE, CONTACT } from "../data";
import { cn } from "../utils/cn";
import { InstagramIcon, SocialLinks, TikTokIcon, WhatsAppIcon } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.07] bg-ink-950/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ink-950/70"
            : "border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="shrink-0 transition-opacity hover:opacity-85" aria-label="EBMG 360 Digital — inicio">
            <Logo size="sm" />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[12.5px] font-medium text-silver-300/90 transition hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#/estrategia"
              className="ml-1 inline-flex items-center gap-1 rounded-full px-3 py-2 text-[11.5px] font-medium text-silver-500 transition hover:text-ice-300"
            >
              <Sparkles className="h-3 w-3" />
              Blueprint
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <SocialLinks className="hidden xl:flex" size="sm" />
            <a href="#asistente" className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11.5px] font-medium text-silver-300 transition hover:border-ice-400/30 hover:text-white sm:inline-flex">
              <span className="badge-dot" />
              Asistente IA
            </a>
            <div className="hidden md:block">
              <a
                href={wa(GENERAL_MESSAGE)}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary btn-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Hablemos
              </a>
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-200 transition hover:bg-white/10 lg:hidden"
              aria-label="Abrir menú de navegación"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[70] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink-950/70 backdrop-blur-md transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-[390px] flex-col overflow-y-auto border-l border-white/10 bg-[linear-gradient(165deg,#0a1421,#04070d)] px-6 pb-8 pt-5 shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.8)] transition-transform duration-400 ease-out",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <Logo size="sm" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-200"
              aria-label="Cerrar menú"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col" aria-label="Navegación móvil">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-[22px] font-medium tracking-tight text-silver-200 transition hover:text-white"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[9px] tracking-widest text-silver-500">
                    0{index + 1}
                  </span>
                  {link.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-silver-500 transition group-hover:text-ice-300" />
              </a>
            ))}
            <a
              href="#/estrategia"
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-[22px] font-medium tracking-tight text-silver-200 transition hover:text-white"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[9px] tracking-widest text-silver-500">06</span>
                Blueprint
              </span>
              <Sparkles className="h-4 w-4 text-ice-400" />
            </a>
          </nav>

          <div className="mt-auto pt-8">
            <a
              href={wa(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary w-full"
            >
              <WhatsAppIcon />
              Diagnóstico gratis
            </a>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-[11px] font-medium text-silver-300"
              >
                <InstagramIcon className="h-4 w-4" /> Instagram
              </a>
              <a
                href={CONTACT.tiktokUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-3 text-[11px] font-medium text-silver-300"
              >
                <TikTokIcon className="h-4 w-4" /> TikTok
              </a>
            </div>
            <div className="mt-6 space-y-1.5 text-center">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-silver-500">Atención directa</p>
              <a href={wa(GENERAL_MESSAGE)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-silver-200">
                <MessageCircle className="h-3.5 w-3.5 text-mint-400" />
                {CONTACT.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
