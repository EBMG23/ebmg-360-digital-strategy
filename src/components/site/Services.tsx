import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Check,
  Code2,
  Compass,
  GraduationCap,
  MessageSquare,
  Palette,
  PenTool,
  Rocket,
  Sparkles,
} from "lucide-react";
import { AUDIENCES, PROCESS, SERVICES, wa } from "../../data";
import { AmbientGlow, ArrowLink, Reveal, SectionHead, WhatsAppIcon } from "../ui";
import { LogoMark } from "../Logo";

const ICONS: Record<string, typeof Rocket> = {
  Rocket,
  BadgeCheck,
  GraduationCap,
  BrainCircuit,
  Code2,
  Sparkles,
  Palette,
  BookOpen,
  MessageSquare,
  Compass,
  PenTool,
};

export function Audiences() {
  return (
    <section id="soluciones" className="relative overflow-hidden border-t border-white/[0.055] py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] mask-fade" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHead
              eyebrow="Tu punto de partida"
              index="00"
              title={
                <>
                  No importa dónde estés.
                  <br />
                  <span className="text-silver-400">Importa hacia dónde vamos.</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-[300px] text-[12px] leading-relaxed text-silver-400">
              Cada perfil tiene un problema distinto. Elige el tuyo y empecemos por la conversación
              correcta, no por un paquete genérico.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {AUDIENCES.map((audience, index) => {
            const Icon = ICONS[audience.icon] ?? Rocket;
            return (
              <Reveal key={audience.id} delay={index * 80}>
                <a
                  href={wa(audience.message)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="card card-hover group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[linear-gradient(160deg,rgba(14,27,46,0.75),rgba(6,12,21,0.82))] p-5 lg:p-6"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-500/[0.07] blur-2xl transition group-hover:bg-brand-500/[0.13]" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-ice-300 transition group-hover:border-ice-400/30 group-hover:bg-brand-500/10">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-silver-500/70">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.17em] text-silver-500">
                    {audience.label}
                  </p>
                  <h3 className="mt-2 font-display text-[18px] font-medium leading-tight tracking-tight text-silver-100">
                    {audience.title}
                  </h3>
                  <p className="mt-2.5 text-[11.5px] leading-relaxed text-silver-400">
                    {audience.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {audience.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-[10.5px] text-silver-400">
                        <Check className="mt-[2px] h-3 w-3 shrink-0 text-brand-400" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center gap-1.5 pt-5 text-[10.5px] font-semibold text-ice-300">
                    {audience.cta}
                    <ArrowUpRight className="h-3 w-3 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BrowserMock() {
  return (
    <div className="relative w-full max-w-[330px] overflow-hidden rounded-xl border border-white/[0.12] bg-ink-950/80 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-3 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b6b]/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#ffd166]/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#34d8b0]/70" />
        <div className="ml-2 flex h-4 flex-1 items-center rounded-md border border-white/[0.06] bg-white/[0.03] px-2 font-mono text-[6.5px] tracking-wider text-silver-500">
          ebmg360.digital
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <LogoMark className="h-5 w-5 rounded-md" />
          <div className="flex gap-2">
            <span className="h-1.5 w-5 rounded-full bg-white/15" />
            <span className="h-1.5 w-4 rounded-full bg-white/10" />
            <span className="h-1.5 w-6 rounded-full bg-brand-400/70" />
          </div>
        </div>
        <div className="mt-5 max-w-[180px]">
          <span className="rounded-full bg-brand-500/20 px-1.5 py-0.5 font-mono text-[5.5px] uppercase tracking-wider text-brand-300">
            Soluciones 360°
          </span>
          <div className="mt-2 h-2.5 w-full rounded-full bg-gradient-to-r from-white/80 to-white/30" />
          <div className="mt-1.5 h-2.5 w-4/5 rounded-full bg-gradient-to-r from-ice-300/60 to-white/15" />
          <div className="mt-2 h-1 w-3/4 rounded-full bg-white/15" />
          <div className="mt-1 h-1 w-2/3 rounded-full bg-white/10" />
          <div className="mt-3 flex gap-2">
            <span className="h-5 w-[62px] rounded-full bg-brand-500 text-center font-mono text-[5px] leading-5 text-white">Empezar</span>
            <span className="h-5 w-[50px] rounded-full border border-white/15 text-center font-mono text-[5px] leading-5 text-silver-400">Ver más</span>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2">
              <div className="h-3 w-3 rounded bg-brand-400/25" />
              <div className="mt-1.5 h-1 w-full rounded bg-white/15" />
              <div className="mt-1 h-1 w-2/3 rounded bg-white/[0.08]" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg border border-white/[0.09] bg-ink-850/95 px-2 py-1.5 shadow-lg backdrop-blur">
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-mint-400/15">
          <span className="h-1 w-1 rounded-full bg-mint-400" />
        </span>
        <div>
          <p className="text-[6.5px] font-semibold text-silver-200">100 / SEO</p>
          <p className="font-mono text-[5px] uppercase tracking-wider text-silver-500">Rendimiento</p>
        </div>
      </div>
    </div>
  );
}

function AIMock() {
  return (
    <div className="relative mt-5 space-y-2">
      <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-brand-500/20">
            <MessageSquare className="h-2.5 w-2.5 text-brand-300" />
          </span>
          <span className="font-mono text-[6.5px] uppercase tracking-wider text-silver-400">Entrada</span>
        </div>
        <span className="font-mono text-[6.5px] text-silver-500">WhatsApp</span>
      </div>
      <div className="ml-2 h-3 w-px bg-gradient-to-b from-brand-400/60 to-ice-400/60" />
      <div className="flex items-center justify-between rounded-lg border border-brand-400/25 bg-brand-500/[0.09] px-2.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-ice-400/15">
            <Sparkles className="h-2.5 w-2.5 text-ice-300" />
          </span>
          <span className="font-mono text-[6.5px] uppercase tracking-wider text-brand-200">Agente IA</span>
        </div>
        <span className="flex items-center gap-1 font-mono text-[6.5px] text-mint-400">
          <span className="h-1 w-1 animate-blink rounded-full bg-mint-400" /> Activo
        </span>
      </div>
      <div className="ml-2 h-3 w-px bg-gradient-to-b from-ice-400/60 to-mint-400/60" />
      <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-mint-400/10">
            <Check className="h-2.5 w-2.5 text-mint-400" />
          </span>
          <span className="font-mono text-[6.5px] uppercase tracking-wider text-silver-400">Lead calificado</span>
        </div>
        <span className="font-mono text-[6.5px] text-silver-500">→ Humano</span>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="relative overflow-hidden py-20 lg:py-28">
      <AmbientGlow className="opacity-60" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHead
              eyebrow="Soluciones 360°"
              index="01"
              title={
                <>
                  Cinco capacidades.
                  <br />
                  <span className="text-gradient">Una sola estrategia.</span>
                </>
              }
              copy="No se trata de tener más piezas, sino de que todas apunten al mismo objetivo. Esto es lo que podemos construir contigo."
            />
          </Reveal>
          <Reveal delay={100}>
            <a href={wa()} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              <WhatsAppIcon className="h-4 w-4 text-mint-400" />
              Hablar con un asesor
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Web */}
          <Reveal className="lg:col-span-7">
            <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.09] bg-[linear-gradient(150deg,rgba(16,32,54,0.92),rgba(6,12,21,0.94))] p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.12]" />
              <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-brand-500/20 blur-[80px]" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-1.5 rounded-full bg-gradient-to-b from-brand-500 to-ice-400" />
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-silver-500">{SERVICES[0].number} / Web</p>
                    <h3 className="mt-1 font-display text-[24px] font-medium tracking-tight text-silver-100 sm:text-[28px]">
                      {SERVICES[0].title}
                    </h3>
                  </div>
                </div>
                <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-mint-400 sm:flex sm:items-center sm:gap-1.5">
                  <span className="badge-dot" /> Conversión
                </span>
              </div>

              <div className="relative mt-5 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-[330px]">
                  <p className="text-[12px] leading-relaxed text-silver-400">{SERVICES[0].description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {SERVICES[0].bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-[10.5px] leading-relaxed text-silver-300">
                        <Check className="mt-[2px] h-3 w-3 shrink-0 text-ice-400" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-1 justify-center sm:justify-end">
                  <BrowserMock />
                </div>
              </div>

              <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {SERVICES[0].tags.map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
                <ArrowLink href={wa(SERVICES[0].message)}>{SERVICES[0].cta}</ArrowLink>
              </div>
            </article>
          </Reveal>

          {/* IA */}
          <Reveal delay={80} className="lg:col-span-5">
            <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-brand-400/[0.16] bg-[linear-gradient(155deg,rgba(14,35,63,0.95),rgba(5,12,23,0.97))] p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-ice-500/15 blur-[70px]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(84,227,255,0.08),transparent_55%)]" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ice-400/25 bg-ice-400/10 text-ice-300">
                    <Sparkles className="h-[19px] w-[19px]" />
                  </span>
                  <span className="chip border-mint-400/20 bg-mint-400/10 text-mint-400">
                    <span className="h-1 w-1 rounded-full bg-mint-400" /> En tendencia
                  </span>
                </div>
                <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-silver-500">{SERVICES[1].number} / Inteligencia</p>
                <h3 className="mt-1 font-display text-[24px] font-medium tracking-tight text-silver-100 sm:text-[27px]">
                  IA & Automatización
                </h3>
                <p className="mt-3 text-[12px] leading-relaxed text-silver-400">
                  {SERVICES[1].short} Asistentes, contenido y flujos diseñados alrededor de cómo trabajas.
                </p>
              </div>
              <AIMock />
              <div className="relative mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {SERVICES[1].tags.map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
                <ArrowLink href={wa(SERVICES[1].message)} className="mt-4">
                  {SERVICES[1].cta}
                </ArrowLink>
              </div>
            </article>
          </Reveal>

          {/* Design */}
          <Reveal delay={40} className="lg:col-span-4">
            <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[linear-gradient(160deg,rgba(14,27,46,0.78),rgba(6,12,21,0.9))] p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-silver-200">
                  <Palette className="h-[17px] w-[17px]" />
                </span>
                <div className="flex gap-1">
                  {["#1F6FFF", "#54E3FF", "#DCE7F4", "#34D8B0"].map((color) => (
                    <span key={color} className="h-3 w-3 rounded-full border border-white/15" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-silver-500">{SERVICES[2].number} / Identidad</p>
              <h3 className="mt-1 font-display text-[21px] font-medium tracking-tight text-silver-100">Diseño & Marca</h3>
              <p className="mt-2 text-[11.5px] leading-relaxed text-silver-400">{SERVICES[2].short}</p>
              <ul className="mt-4 space-y-1.5">
                {SERVICES[2].bullets.slice(0, 2).map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-[10px] text-silver-400">
                    <Check className="mt-[2px] h-3 w-3 shrink-0 text-brand-400" /> {bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <ArrowLink href={wa(SERVICES[2].message)}>{SERVICES[2].cta}</ArrowLink>
              </div>
            </article>
          </Reveal>

          {/* Academy */}
          <Reveal delay={120} className="lg:col-span-4">
            <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[linear-gradient(160deg,rgba(14,27,46,0.78),rgba(6,12,21,0.9))] p-6">
              <div className="pointer-events-none absolute -bottom-12 -right-10 h-32 w-32 rounded-full bg-brand-500/10 blur-2xl" />
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-brand-300">
                  <GraduationCap className="h-[18px] w-[18px]" />
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-brand-300">Cohortes</span>
              </div>
              <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-silver-500">{SERVICES[3].number} / Formación</p>
              <h3 className="mt-1 font-display text-[21px] font-medium tracking-tight text-silver-100">Academia 360°</h3>
              <p className="mt-2 text-[11.5px] leading-relaxed text-silver-400">{SERVICES[3].short}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["ChatGPT", "Gemini", "Claude", "React"].map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { label: "IA aplicada", value: 92 },
                  { label: "Programación", value: 78 },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-wider text-silver-500">
                      <span>{bar.label}</span>
                      <span>{bar.value}%</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-ice-400" style={{ width: `${bar.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-5">
                <ArrowLink href={wa(SERVICES[3].message)}>{SERVICES[3].cta}</ArrowLink>
              </div>
            </article>
          </Reveal>

          {/* Academic */}
          <Reveal delay={200} className="lg:col-span-4">
            <article className="card-hover group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[linear-gradient(160deg,rgba(14,27,46,0.78),rgba(6,12,21,0.9))] p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-ice-300">
                  <BookOpen className="h-[17px] w-[17px]" />
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-silver-500">APA 7 · Defensa</span>
              </div>
              <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-silver-500">{SERVICES[4].number} / Académico</p>
              <h3 className="mt-1 font-display text-[21px] font-medium tracking-tight text-silver-100">Apoyo Académico</h3>
              <p className="mt-2 text-[11.5px] leading-relaxed text-silver-400">{SERVICES[4].short}</p>
              <div className="mt-4 flex gap-2">
                <div className="flex-1 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2">
                  <p className="font-mono text-[6.5px] uppercase tracking-wider text-silver-500">Tesis</p>
                  <div className="mt-1.5 h-1 w-3/4 rounded bg-ice-300/50" />
                  <div className="mt-1 h-1 w-1/2 rounded bg-white/15" />
                </div>
                <div className="flex-1 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2">
                  <p className="font-mono text-[6.5px] uppercase tracking-wider text-silver-500">Slides</p>
                  <div className="mt-1.5 flex h-4 items-end gap-[3px]">
                    {[40, 65, 50, 85].map((height, i) => (
                      <span key={i} className="flex-1 rounded-sm bg-brand-500/60" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-auto pt-5">
                <ArrowLink href={wa(SERVICES[4].message)}>{SERVICES[4].cta}</ArrowLink>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden border-y border-white/[0.055] bg-[linear-gradient(180deg,rgba(9,18,30,0.7),rgba(4,7,13,0.2))] py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHead
              eyebrow="Método 360°"
              index="02"
              title={
                <>
                  De la idea al lanzamiento,
                  <br />
                  <span className="text-silver-400">sin perder el rumbo.</span>
                </>
              }
              copy="Un proceso transparente, con entregables claros y un único responsable de principio a fin."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="glass-soft flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint-400/10">
                <Compass className="h-4 w-4 text-mint-400" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-silver-200">Diagnóstico gratuito</p>
                <p className="text-[9.5px] text-silver-500">20 min para encontrar tu siguiente ventaja</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" aria-hidden="true" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((step, index) => {
              const Icon = ICONS[step.icon] ?? Rocket;
              return (
                <Reveal key={step.number} delay={index * 70}>
                  <div className="group relative h-full rounded-2xl border border-transparent p-1 transition hover:border-white/[0.08] hover:bg-white/[0.025]">
                    <div className="relative flex h-[68px] items-center gap-3">
                      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-ink-900 text-ice-300 shadow-[0_0_0_6px_#060d17] transition group-hover:border-ice-400/40 group-hover:bg-brand-500/10">
                        <Icon className="h-[16px] w-[16px]" />
                      </span>
                      <span className="font-display text-[40px] font-bold leading-none tracking-tighter text-white/[0.07] transition group-hover:text-white/[0.12]">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[16px] font-medium tracking-tight text-silver-100">{step.title}</h3>
                    <p className="mt-2 text-[11px] leading-relaxed text-silver-400">{step.description}</p>
                    <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.14em] text-brand-300/80">{step.detail}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 sm:flex-row">
            <p className="text-center text-[12px] text-silver-300 sm:text-left">
              <span className="font-semibold text-silver-100">¿Empezamos por el paso 01?</span> Te decimos con
              honestidad si somos la solución correcta.
            </p>
            <a
              href={wa(
                "Hola, EBMG 360 Digital 👋 Quiero empezar con el diagnóstico gratuito de 20 minutos. Tengo un proyecto de [tipo de proyecto] y quiero [objetivo]. ¿Cuándo podemos conversar?"
              )}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary btn-sm"
            >
              <WhatsAppIcon className="h-4 w-4" /> Agendar diagnóstico
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
