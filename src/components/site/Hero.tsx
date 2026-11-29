import { ArrowDown, ArrowUpRight, Check, Code2, GraduationCap, Palette, Sparkles, Star } from "lucide-react";
import { GENERAL_MESSAGE, STACK, wa } from "../../data";
import { LogoMark } from "../Logo";
import { AmbientGlow, InstagramIcon, Reveal, TikTokIcon, WhatsAppIcon } from "../ui";

const DIAGNOSTIC_MESSAGE =
  "Hola, EBMG 360 Digital 👋 Quiero aprovechar el diagnóstico gratuito 360°. Mi nombre es [nombre] y necesito ayuda con [web / IA / diseño / curso / proyecto académico]. Mi objetivo es [objetivo]. ¿Cuándo podemos conversar?";

const NODES = [
  { label: "Web", icon: Code2, position: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2", accent: "text-brand-300" },
  { label: "IA", icon: Sparkles, position: "right-0 top-1/2 translate-x-1/2 -translate-y-1/2", accent: "text-ice-400" },
  { label: "Diseño", icon: Palette, position: "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2", accent: "text-silver-200" },
  { label: "Academia", icon: GraduationCap, position: "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2", accent: "text-ice-300" },
];

export function Hero() {
  return (
    <section id="top" className="noise relative overflow-hidden pb-12 pt-[110px] sm:pt-[126px] lg:pb-16 lg:pt-[152px]">
      <AmbientGlow />
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[160px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 xl:col-span-6">
            <Reveal>
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] py-1.5 pl-2 pr-3.5 backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-400/10 px-2 py-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.14em] text-mint-400">
                  <span className="badge-dot" /> Agenda abierta
                </span>
                <span className="text-[10.5px] font-medium text-silver-300">Diagnóstico 360° sin costo</span>
                <span className="hidden h-3 w-px bg-white/15 sm:block" />
                <span className="hidden font-mono text-[8.5px] uppercase tracking-[0.12em] text-silver-500 sm:block">
                  Venezuela → LATAM
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="h1 mt-6 text-balance">
                Todo tu ecosistema digital, en una sola dirección:{" "}
                <span className="relative inline-block">
                  <span className="text-gradient-blue">360°.</span>
                  <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-500/70" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 9C52 3 118 2.5 198 6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="lead mt-6 max-w-[540px]">
                Unimos <strong className="font-medium text-silver-200">desarrollo web, inteligencia artificial, diseño y formación</strong>{" "}
                en una estrategia que convierte ideas dispersas en presencia digital, sistemas que trabajan y
                marcas que se recuerdan.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={wa(DIAGNOSTIC_MESSAGE)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-primary btn-lg w-full sm:w-auto"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Quiero mi diagnóstico gratis
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#servicios" className="btn btn-secondary btn-lg w-full sm:w-auto">
                  Explorar soluciones 360°
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={290}>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    {["EM", "MR", "LA"].map((initials, index) => (
                      <span
                        key={initials}
                        className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink-950 bg-gradient-to-br from-ink-700 to-ink-850 font-mono text-[7.5px] font-semibold text-silver-200"
                        style={{ zIndex: 3 - index }}
                      >
                        {initials}
                      </span>
                    ))}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink-950 bg-brand-500 text-[10px] font-bold text-white">
                      +
                    </span>
                  </div>
                  <p className="text-[10.5px] leading-tight text-silver-400">
                    Atención directa con el equipo
                    <br />
                    <span className="text-silver-500">Sin intermediarios. Respuesta &lt; 24 h.</span>
                  </p>
                </div>
                <div className="h-7 w-px bg-white/10" />
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-0.5 text-ice-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                  <p className="text-[10.5px] text-silver-400">
                    <span className="font-semibold text-silver-200">360°</span> de acompañamiento
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hero visual */}
          <div className="relative lg:col-span-6">
            <Reveal delay={180} className="relative mx-auto w-full max-w-[570px]">
              <div className="relative overflow-hidden rounded-[30px] border border-white/[0.11] bg-[linear-gradient(155deg,rgba(13,26,43,0.92),rgba(5,10,18,0.96))] p-2 shadow-[0_40px_120px_-40px_rgba(12,74,170,0.75)] sm:p-3">
                <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.16]" />
                <img
                  src="/images/hero-core.jpg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-24 h-[430px] w-[430px] rounded-full object-cover opacity-55 mix-blend-screen blur-[1px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(31,111,255,0.18),transparent_55%)]" />

                <div className="relative rounded-[24px] border border-white/[0.07] bg-ink-950/55 p-4 backdrop-blur-md sm:p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <LogoMark className="h-8 w-8 rounded-lg" />
                      <div>
                        <p className="text-[11px] font-semibold tracking-tight text-silver-100">EBMG Digital OS</p>
                        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-silver-500">
                          Sistema 360° · activo
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.03] px-2 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-mint-400" />
                      <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-silver-400">Live</span>
                    </div>
                  </div>

                  <div className="my-5 h-px w-full bg-white/[0.06]" />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-silver-500">Crecimiento integrado</p>
                      <p className="mt-1 font-display text-[20px] font-medium leading-tight tracking-tight text-silver-100 sm:text-[23px]">
                        Tu marca,
                        <br />
                        en su mejor ángulo.
                      </p>
                    </div>
                    <span className="chip border-brand-400/20 bg-brand-500/10 text-[8px] text-brand-300">
                      <Sparkles className="h-2.5 w-2.5" /> IA aplicada
                    </span>
                  </div>

                  <div className="relative mx-auto mt-6 aspect-square w-full max-w-[300px] sm:max-w-[320px]">
                    <div className="orbit-ring absolute inset-0 animate-spin-slow opacity-70" />
                    <div className="orbit-ring absolute inset-[13%] animate-spin-reverse opacity-50" />
                    <div className="absolute inset-[25%] rounded-full bg-brand-600/20 blur-2xl" />
                    <div className="absolute inset-[30%] flex flex-col items-center justify-center rounded-full border border-white/[0.09] bg-[radial-gradient(circle_at_40%_25%,#1b3f6b,#08111d_72%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_20px_40px_-20px_rgba(0,0,0,0.8)]">
                      <span className="font-display text-[27px] font-bold italic tracking-tight text-gradient-blue sm:text-[32px]">
                        360°
                      </span>
                      <span className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.2em] text-silver-400">Tu marca</span>
                    </div>

                    {NODES.map((node, index) => (
                      <div
                        key={node.label}
                        className={`absolute ${node.position} z-10 flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-ink-850/90 px-2 py-1.5 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.9)] backdrop-blur-md sm:px-2.5 ${
                          index === 1 ? "flex-col gap-1 py-2" : ""
                        }`}
                      >
                        <node.icon className={`h-3 w-3 ${node.accent}`} />
                        <span className="text-[8.5px] font-medium text-silver-200 sm:text-[9.5px]">{node.label}</span>
                      </div>
                    ))}

                    <span className="absolute left-[16%] top-[18%] h-1 w-1 animate-blink rounded-full bg-ice-300" />
                    <span className="absolute bottom-[20%] right-[14%] h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-2">
                    {[
                      { label: "Estrategia", value: "Clara" },
                      { label: "Tecnología", value: "Aplicada" },
                      { label: "Resultado", value: "360°" },
                    ].map((metric) => (
                      <div key={metric.label} className="rounded-xl border border-white/[0.06] bg-white/[0.025] px-2.5 py-2">
                        <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-silver-500">{metric.label}</p>
                        <p className="mt-0.5 text-[11px] font-semibold tracking-tight text-silver-200">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating assistant card */}
              <div className="absolute -right-3 -top-7 z-20 hidden w-[225px] animate-float rounded-2xl border border-white/[0.12] bg-[linear-gradient(155deg,rgba(14,28,47,0.97),rgba(6,12,21,0.97))] p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:block lg:-right-8">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-6 w-6 items-center justify-center rounded-lg border border-brand-400/30 bg-brand-500/15">
                    <Sparkles className="h-3 w-3 text-ice-300" />
                    <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full border border-ink-900 bg-mint-400" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9.5px] font-semibold text-silver-100">EBMG Bot 360</p>
                    <p className="font-mono text-[7px] uppercase tracking-wider text-mint-400">En línea ahora</p>
                  </div>
                </div>
                <div className="mt-3 rounded-lg rounded-tl-sm border border-white/[0.07] bg-white/[0.04] px-2.5 py-2">
                  <p className="text-[9px] leading-relaxed text-silver-300">
                    Necesito una web que venda más y usar IA en mi negocio.
                  </p>
                </div>
                <div className="ml-5 mt-1.5 rounded-lg rounded-tr-sm border border-brand-400/20 bg-brand-500/15 px-2.5 py-2">
                  <p className="text-[9px] leading-relaxed text-brand-100">
                    Excelente. Te recomiendo Web 360 + IA. ¿Te comparto un resumen?
                  </p>
                </div>
              </div>

              {/* Floating result card */}
              <div className="absolute -bottom-6 -left-2 z-20 hidden items-center gap-3 rounded-2xl border border-white/[0.12] bg-ink-850/95 px-3.5 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:flex lg:-left-7">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-mint-400/25 bg-mint-400/10">
                  <Check className="h-4 w-4 text-mint-400" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold text-silver-100">Ecosistema listo</p>
                  <p className="font-mono text-[7.5px] uppercase tracking-[0.13em] text-silver-500">Web · IA · Diseño · Marca</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={320}>
          <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[260px]">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-silver-500">Capacidades conectadas</p>
              <p className="mt-1 text-[11px] text-silver-400">Herramientas modernas, criterio humano.</p>
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com/ezequielbenjamin1202"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-8 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 text-[10px] font-medium text-silver-400 transition hover:border-white/20 hover:text-white"
              >
                <InstagramIcon className="h-3 w-3" /> Casos y detrás de cámaras
              </a>
              <a
                href="https://tiktok.com/@ezequielmedina630"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-8 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 text-[10px] font-medium text-silver-400 transition hover:border-white/20 hover:text-white"
              >
                <TikTokIcon className="h-3 w-3" /> Aprende con nosotros
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-10 border-y border-white/[0.06] bg-white/[0.012] py-4">
        <div className="mx-auto flex max-w-[1320px] items-center gap-8 px-5 sm:px-8">
          <span className="hidden shrink-0 font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver-500 md:block">
            Stack & herramientas
          </span>
          <div className="marquee flex-1">
            <div className="marquee-track items-center">
              {[...STACK, ...STACK].map((tech, index) => (
                <span key={`${tech}-${index}`} className="flex items-center">
                  <span className="px-5 text-[11px] font-medium tracking-tight text-silver-400 sm:px-7">{tech}</span>
                  <span className="h-1 w-1 rounded-full bg-brand-500/60" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 pt-6 sm:px-8">
        <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-silver-500">
          Estrategia · Diseño · Código · IA · Formación
        </p>
        <a href={wa(GENERAL_MESSAGE)} target="_blank" rel="noreferrer noopener" className="hidden items-center gap-1.5 text-[10px] font-medium text-silver-400 transition hover:text-ice-300 sm:inline-flex">
          Hablemos de tu proyecto <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
