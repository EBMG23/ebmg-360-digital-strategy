import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  Mic,
  PenTool,
  Play,
  Presentation,
  Sparkles,
  X,
} from "lucide-react";
import {
  COURSES,
  PROJECT_FILTERS,
  PROJECTS,
  wa,
  type Course,
  type Project,
} from "../../data";
import { ArrowLink, Reveal, SectionHead, WhatsAppIcon } from "../ui";
import { cn } from "../../utils/cn";

/* ------------------------------ PROJECT PREVIEWS ------------------------------ */

function ProjectPreview({ variant }: { variant: Project["variant"] }) {
  if (variant === "web") {
    return (
      <div className="flex h-full items-center justify-center p-5">
        <div className="w-full max-w-[260px] overflow-hidden rounded-lg border border-white/[0.14] bg-[#07101c] shadow-2xl">
          <div className="flex items-center gap-1 border-b border-white/[0.07] px-2.5 py-1.5">
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="h-1 w-1 rounded-full bg-white/15" />
            <span className="ml-1.5 font-mono text-[5.5px] tracking-wider text-silver-500">novastudio.co</span>
          </div>
          <div className="relative p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-[8px] font-semibold tracking-[0.18em] text-silver-200">NOVA</span>
              <div className="flex gap-2">
                <span className="h-[2px] w-4 rounded bg-white/20" />
                <span className="h-[2px] w-4 rounded bg-white/20" />
              </div>
            </div>
            <p className="mt-6 font-display text-[17px] font-light leading-[1.05] tracking-tight text-white">
              Espacios que
              <br />
              <span className="italic text-ice-300">inspiran.</span>
            </p>
            <div className="mt-4 flex gap-2">
              <div className="h-12 w-16 rounded-sm bg-[linear-gradient(135deg,#3a5e7e,#a2c4d8)]" />
              <div className="h-12 w-12 rounded-sm bg-[linear-gradient(135deg,#1d3347,#6d879d)]" />
              <div className="flex h-12 flex-1 items-end rounded-sm border border-white/10 p-1.5">
                <span className="font-mono text-[5px] uppercase tracking-wider text-silver-500">Ver proyectos ↗</span>
              </div>
            </div>
            <p className="absolute bottom-2.5 right-3 font-mono text-[5px] uppercase tracking-[0.15em] text-silver-600">Arquitectura</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "ecommerce") {
    return (
      <div className="relative flex h-full items-end justify-center gap-3 p-5">
        <div className="absolute left-5 top-5 rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-1">
          <p className="font-mono text-[6px] uppercase tracking-wider text-ice-300">Pedido listo</p>
          <p className="mt-0.5 text-[8px] font-semibold text-white">+24 esta semana</p>
        </div>
        <div className="hidden w-[120px] translate-y-5 rounded-lg border border-white/[0.1] bg-[#0a1522] p-2.5 sm:block">
          <div className="h-9 rounded bg-[linear-gradient(135deg,#22374d,#43627f)]" />
          <div className="mt-2 h-1 w-3/4 rounded bg-white/25" />
          <div className="mt-1 h-1 w-1/2 rounded bg-white/10" />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[7px] font-semibold text-silver-200">$12.00</span>
            <span className="h-3.5 w-3.5 rounded-full bg-brand-500/70" />
          </div>
        </div>
        <div className="relative w-[142px] rounded-[14px] border border-white/[0.16] bg-[#07101a] p-2 shadow-2xl">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/20" />
          <div className="rounded-md bg-[linear-gradient(145deg,#1b496c,#5c8ba5)] p-3">
            <span className="rounded-full bg-white/15 px-1.5 py-0.5 font-mono text-[4.5px] uppercase tracking-wider text-white">Aurora</span>
            <p className="mt-3 font-display text-[11px] font-medium leading-tight text-white">Sabor que vuelve.</p>
            <p className="mt-1 text-[5px] text-white/70">Menú digital · Pedidos en línea</p>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {[0, 1].map((i) => (
              <div key={i} className="rounded-md border border-white/[0.07] bg-white/[0.04] p-1.5">
                <div className="h-6 rounded-sm bg-[linear-gradient(135deg,#314b60,#182838)]" />
                <div className="mt-1 h-1 w-3/4 rounded bg-white/20" />
                <div className="mt-1 h-1 w-1/2 rounded bg-white/[0.08]" />
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-1 rounded-md bg-brand-500 py-1.5">
            <span className="text-[5.5px] font-semibold text-white">Ver catálogo</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "brand") {
    return (
      <div className="relative flex h-full items-center justify-center overflow-hidden">
        <span className="absolute -left-4 top-2 font-display text-[150px] font-bold italic leading-none text-white/[0.025]">L</span>
        <div className="relative z-10 flex flex-col items-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/[0.14] bg-[linear-gradient(150deg,#16283e,#07111d)] shadow-[0_18px_50px_-16px_rgba(0,0,0,0.9)]">
            <span className="text-chrome font-display text-[30px] font-bold italic tracking-tighter">L<span className="text-gradient-blue">360</span></span>
          </span>
          <p className="mt-3 font-display text-[9px] uppercase tracking-[0.32em] text-silver-300">Legal 360</p>
          <div className="mt-3 flex gap-1.5">
            {["#0A1421", "#1F6FFF", "#54E3FF", "#DCE7F4"].map((color) => (
              <span key={color} className="h-4 w-4 rounded-full border border-white/20" style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 left-4 rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-1 backdrop-blur">
          <p className="font-mono text-[5.5px] uppercase tracking-wider text-silver-500">Identidad visual</p>
          <p className="text-[7px] font-medium text-silver-200">Sistema de marca</p>
        </div>
      </div>
    );
  }

  if (variant === "assistant") {
    return (
      <div className="flex h-full items-center justify-center p-5">
        <div className="w-full max-w-[250px] rounded-xl border border-white/[0.12] bg-[#07101c] p-3 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-white/[0.06] pb-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-500/20">
              <Sparkles className="h-3 w-3 text-ice-300" />
            </span>
            <div>
              <p className="text-[7.5px] font-semibold text-white">Asistente 360</p>
              <p className="flex items-center gap-1 font-mono text-[5px] text-mint-400">
                <span className="h-1 w-1 rounded-full bg-mint-400" /> En línea
              </p>
            </div>
            <span className="ml-auto flex items-center gap-0.5">
              {[4, 8, 5, 9, 6].map((h, i) => (
                <span key={i} className="w-[1.5px] rounded-full bg-ice-400/70" style={{ height: `${h * 1.6}px` }} />
              ))}
            </span>
          </div>
          <div className="mt-2.5 rounded-md rounded-tl-sm border border-white/[0.07] bg-white/[0.04] px-2 py-1.5">
            <p className="text-[6.5px] leading-relaxed text-silver-300">Hola, quiero agendar una cita para mañana.</p>
          </div>
          <div className="ml-5 mt-1.5 rounded-md rounded-tr-sm border border-brand-400/20 bg-brand-500/15 px-2 py-1.5">
            <p className="text-[6.5px] leading-relaxed text-brand-100">Claro. Tengo disponibilidad a las 9:00 y 11:30. ¿Cuál prefieres?</p>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-1.5">
            <span className="font-mono text-[5.5px] uppercase tracking-wider text-silver-500">Lead</span>
            <span className="flex items-center gap-1 rounded-full bg-mint-400/10 px-1.5 py-0.5 font-mono text-[5px] text-mint-400">
              <Check className="h-2 w-2" /> Calificado
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "platform") {
    return (
      <div className="flex h-full items-center justify-center gap-3 p-5">
        <div className="w-[145px] -rotate-3 rounded-lg border border-white/[0.1] bg-[#091523] p-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[5px] uppercase tracking-wider text-silver-500">Ruta IA</span>
            <Play className="h-2.5 w-2.5 text-ice-300" />
          </div>
          <p className="mt-2 font-display text-[10px] font-medium leading-tight text-white">Prompting para negocios</p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-brand-500" />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[4.5px] text-silver-500">
            <span>3 de 5 módulos</span>
            <span>67%</span>
          </div>
        </div>
        <div className="w-[145px] rotate-3 rounded-lg border border-brand-400/20 bg-[#0b1a2c] p-2.5 shadow-xl">
          <span className="font-mono text-[5px] uppercase tracking-wider text-ice-300">Próxima sesión</span>
          <p className="mt-2 font-display text-[10px] font-medium leading-tight text-white">Agentes que trabajan por ti</p>
          <div className="mt-2 flex items-center gap-1.5">
            <CalendarDays className="h-2.5 w-2.5 text-silver-400" />
            <span className="text-[5.5px] text-silver-400">Sábado · 10:00</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/[0.07] pt-2">
            <div className="flex -space-x-1">
              {["MR", "LA", "DP"].map((n) => (
                <span key={n} className="flex h-3 w-3 items-center justify-center rounded-full border border-[#0b1a2c] bg-ink-700 text-[3.5px] text-silver-300">{n}</span>
              ))}
            </div>
            <span className="rounded-full bg-mint-400/15 px-1.5 py-0.5 font-mono text-[4.5px] text-mint-400">En vivo</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full items-center justify-center p-5">
      <div className="relative w-full max-w-[260px] rounded-lg border border-white/[0.12] bg-[#f1f5f9] p-3 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-300/70 pb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-emerald-600" />
            <span className="font-mono text-[5px] font-semibold uppercase tracking-wider text-slate-600">Data Verde</span>
          </div>
          <span className="font-mono text-[4.5px] uppercase tracking-wider text-slate-400">Defensa · 2026</span>
        </div>
        <p className="mt-3 font-display text-[12px] font-semibold leading-tight tracking-tight">
          Impacto ambiental en
          <br />
          ecosistemas urbanos
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded border border-slate-300/70 bg-white p-1.5">
            <p className="font-mono text-[4px] uppercase tracking-wider text-slate-500">Hallazgos</p>
            <div className="mt-1.5 flex h-8 items-end gap-1">
              {[38, 55, 44, 72, 61, 90].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-[#1F6FFF]" style={{ height: `${h}%`, opacity: 0.5 + i * 0.08 }} />
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[4px] uppercase tracking-wider text-slate-500">Método</p>
            <div className="h-1 w-full rounded bg-slate-300" />
            <div className="h-1 w-4/5 rounded bg-slate-300" />
            <div className="h-1 w-full rounded bg-slate-200" />
            <div className="mt-2 rounded bg-[#0b2a54] px-1.5 py-1">
              <p className="text-[4.5px] font-medium text-white">Resultados validados</p>
            </div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="font-mono text-[4px] uppercase tracking-wider text-slate-500">Fuente: elaboración propia</span>
          <span className="flex items-center gap-0.5 text-[4.5px] font-medium text-emerald-700">
            <Check className="h-2 w-2" /> Listo
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ PORTFOLIO ------------------------------ */

export function Portfolio() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("Todos");
  const [selected, setSelected] = useState<Project | null>(null);

  const projects = useMemo(
    () => (filter === "Todos" ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter]
  );

  useEffect(() => {
    document.body.classList.toggle("no-scroll", Boolean(selected));
    return () => document.body.classList.remove("no-scroll");
  }, [selected]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="portafolio" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHead
              eyebrow="Portafolio 360°"
              index="03"
              title={
                <>
                  Ideas que se ven bien.
                  <br />
                  <span className="text-gradient">Sistemas que funcionan.</span>
                </>
              }
              copy="Casos demostrativos de nuestra dirección creativa y técnica. Tu proyecto se diseña desde cero, a la medida de tu contexto."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.025] p-1.5">
              {PROJECT_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[10px] font-medium transition",
                    filter === item
                      ? "bg-white text-ink-950 shadow-sm"
                      : "text-silver-400 hover:bg-white/[0.06] hover:text-white"
                  )}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="card-hover group flex h-full w-full flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[linear-gradient(160deg,rgba(13,26,43,0.82),rgba(6,12,21,0.92))] text-left"
                aria-label={`Ver el caso ${project.title}`}
              >
                <div className="relative h-[215px] overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(circle_at_30%_20%,rgba(31,111,255,0.15),transparent_60%),linear-gradient(145deg,#0a1524,#050b13)]">
                  <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.12]" />
                  <ProjectPreview variant={project.variant} />
                  <span className="absolute left-3 top-3 rounded-full border border-white/[0.12] bg-ink-950/70 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-silver-300 backdrop-blur">
                    {project.categoryLabel}
                  </span>
                  <span className="absolute right-3 top-3 flex h-7 w-7 translate-y-1 items-center justify-center rounded-full border border-white/15 bg-ink-950/70 text-silver-300 opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-silver-500">
                      Caso / 0{PROJECTS.findIndex((p) => p.id === project.id) + 1}
                    </span>
                    <span className="h-px flex-1 bg-white/[0.08]" />
                    <span className="font-mono text-[8px] text-silver-500">{project.timeline}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[19px] font-medium tracking-tight text-silver-100">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-silver-400">{project.summary}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-[10.5px] font-semibold text-ice-300">
                    Ver el caso completo
                    <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.02] px-5 py-4 sm:flex-row">
            <p className="text-center text-[11.5px] text-silver-400 sm:text-left">
              <span className="font-medium text-silver-200">Tu proyecto puede ser el próximo.</span> Empecemos por
              entender qué quieres lograr.
            </p>
            <a
              href={wa("Hola, EBMG 360 Digital 👋 Vi su portafolio y quiero construir algo así para mi marca. Mi proyecto es [tipo de proyecto] y busco [objetivo]. ¿Podemos conversar?")}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-secondary btn-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-mint-400" />
              Quiero algo así
            </a>
          </div>
        </Reveal>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[85] flex items-end justify-center bg-ink-950/80 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
        >
          <button type="button" className="absolute inset-0" onClick={() => setSelected(null)} aria-label="Cerrar caso haciendo clic fuera" />
          <div className="noise relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[26px] border border-white/[0.1] bg-[linear-gradient(165deg,#0b1727,#050b13)] shadow-2xl sm:rounded-[26px]">
            <div className="relative h-[230px] overflow-hidden border-b border-white/[0.08] bg-[radial-gradient(circle_at_30%_20%,rgba(31,111,255,0.18),transparent_60%),#07101a] sm:h-[270px]">
              <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.12]" />
              <div className="h-full scale-[1.15] sm:scale-125">
                <ProjectPreview variant={selected.variant} />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07101a] to-transparent" />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="rounded-full border border-white/[0.12] bg-ink-950/75 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-silver-200 backdrop-blur">
                  {selected.categoryLabel}
                </span>
                <span className="rounded-full border border-white/[0.12] bg-ink-950/75 px-3 py-1 font-mono text-[8px] text-silver-400 backdrop-blur">
                  Caso demostrativo
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/75 text-silver-300 backdrop-blur transition hover:bg-white/10 hover:text-white"
                aria-label="Cerrar ventana del caso"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Proyecto 360°</p>
                  <h3 id="project-title" className="h3 mt-2 text-[28px]">{selected.title}</h3>
                  <p className="mt-1.5 max-w-md text-[12px] text-silver-400">{selected.summary}</p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5">
                  <Clock className="h-3 w-3 text-silver-500" />
                  <span className="font-mono text-[8px] uppercase tracking-wider text-silver-400">{selected.timeline}</span>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-silver-500">El reto</p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-silver-300">{selected.challenge}</p>
                </div>
                <div className="rounded-xl border border-brand-400/15 bg-brand-500/[0.05] p-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-brand-300">La solución</p>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-silver-300">{selected.solution}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-silver-500">Entregables</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selected.deliverables.map((item) => (
                    <span key={item} className="chip">
                      <Check className="h-2.5 w-2.5 text-ice-400" /> {item}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-start gap-2 border-t border-white/[0.07] pt-3">
                  <Sparkles className="mt-[2px] h-3.5 w-3.5 shrink-0 text-ice-300" />
                  <p className="text-[11px] leading-relaxed text-silver-300">
                    <span className="font-medium text-silver-100">Impacto esperado: </span>
                    {selected.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a href={wa(selected.message)} target="_blank" rel="noreferrer noopener" className="btn btn-primary flex-1">
                  <WhatsAppIcon className="h-4 w-4" /> Quiero algo así
                </a>
                <button type="button" onClick={() => setSelected(null)} className="btn btn-secondary sm:flex-none">
                  Seguir explorando
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ------------------------------ ACADEMY ------------------------------ */

const COURSE_FILTERS = ["Todos", "IA", "Programación", "Contenido"] as const;

export function Academy({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  const [filter, setFilter] = useState<(typeof COURSE_FILTERS)[number]>("Todos");
  const courses = useMemo(
    () => (filter === "Todos" ? COURSES : COURSES.filter((course) => course.category === filter)),
    [filter]
  );

  return (
    <section id="academia" className="relative overflow-hidden border-t border-white/[0.055] py-20 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-brand-600/[0.08] blur-[150px]" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.1]">
            <img
              src="/images/academy-ai.jpg"
              alt="Visualización de una red neuronal aplicada al aprendizaje de inteligencia artificial"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,9,16,0.97)_0%,rgba(5,12,22,0.83)_48%,rgba(4,8,15,0.28)_100%)]" />
            <div className="absolute inset-0 bg-grid-fine opacity-[0.1]" />
            <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ice-400/25 bg-ice-400/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-ice-300">
                    <GraduationCap className="h-3 w-3" /> Academia 360°
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-silver-500">
                    Cohorte 2026 · Modalidad online
                  </span>
                </div>
                <h2 className="h2 mt-5 max-w-[600px] text-balance">
                  Aprende IA de quien
                  <br />
                  <span className="text-gradient-blue">la usa todos los días.</span>
                </h2>
                <p className="lead mt-4 max-w-[520px]">
                  Sin fórmulas mágicas ni teoría sin contexto. Rutas prácticas para recuperar horas, producir
                  mejor y convertirte en la persona que tu equipo consulta cuando la tecnología avanza.
                </p>
                <div className="mt-6 grid max-w-[480px] grid-cols-1 gap-2 sm:grid-cols-2">
                  {[
                    "Clases en vivo y grabaciones",
                    "Plantillas y prompts listos",
                    "Proyectos con aplicación real",
                    "Certificado EBMG 360 Digital",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[11px] text-silver-300">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500/15">
                        <Check className="h-2.5 w-2.5 text-ice-300" />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a href="#cursos" className="btn btn-primary">
                    Explorar las 6 rutas <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={wa("Hola, EBMG 360 Digital 👋 Quiero recibir el temario de la Academia 360°. Me interesa [IA / programación / contenido] y tengo nivel [principiante / intermedio]. ¿Cuál es la próxima cohorte?")}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-secondary"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-mint-400" /> Pedir temario
                  </a>
                </div>
              </div>
              <div className="relative hidden lg:col-span-5 lg:block">
                <div className="absolute right-0 top-1/2 w-[260px] -translate-y-1/2 animate-float-soft rounded-2xl border border-white/[0.14] bg-[linear-gradient(160deg,rgba(13,29,49,0.95),rgba(5,12,21,0.95))] p-4 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-silver-500">Tu avance</span>
                    <span className="chip border-mint-400/20 bg-mint-400/10 text-[7.5px] text-mint-400">En vivo</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/[0.08]">
                      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
                        <circle cx="28" cy="28" r="24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                        <circle cx="28" cy="28" r="24" fill="none" stroke="#54E3FF" strokeWidth="3" strokeLinecap="round" strokeDasharray="150" strokeDashoffset="45" />
                      </svg>
                      <span className="font-display text-[14px] font-semibold text-white">70%</span>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-silver-100">Ruta IA aplicada</p>
                      <p className="mt-0.5 font-mono text-[7px] uppercase tracking-wider text-silver-500">4 de 6 módulos</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    {["ChatGPT & Gemini", "Prompting avanzado", "Agentes y flujos"].map((item, i) => (
                      <div key={item} className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
                        <span className={cn("flex h-4 w-4 items-center justify-center rounded-full", i < 2 ? "bg-mint-400/15 text-mint-400" : "bg-brand-500/15 text-ice-300")}>
                          {i < 2 ? <Check className="h-2.5 w-2.5" /> : <Play className="h-2 w-2" />}
                        </span>
                        <span className="text-[9.5px] text-silver-300">{item}</span>
                        <span className="ml-auto font-mono text-[6.5px] uppercase tracking-wider text-silver-600">{i < 2 ? "Hecho" : "Hoy"}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-500/20">
                      <Sparkles className="h-3 w-3 text-ice-300" />
                    </div>
                    <p className="text-[8.5px] leading-tight text-silver-400">
                      <span className="font-medium text-silver-200">Asistente de estudio:</span> resuelve tus dudas 24/7.
                    </p>
                  </div>
                </div>
                <span className="absolute bottom-2 left-0 rounded-full border border-white/[0.1] bg-ink-950/70 px-3 py-1.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-silver-400 backdrop-blur">
                  <Mic className="mr-1 inline h-2.5 w-2.5 text-ice-300" /> Clases con audios y resúmenes
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div id="cursos" className="mt-14 scroll-mt-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <Reveal>
              <div>
                <p className="eyebrow">Rutas de aprendizaje</p>
                <h3 className="h3 mt-3 text-[26px] sm:text-[30px]">Elige tu próxima ventaja.</h3>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="flex flex-wrap gap-1.5">
                {COURSE_FILTERS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[10px] font-medium transition",
                      filter === item
                        ? "border-white/20 bg-white text-ink-950"
                        : "border-white/[0.08] bg-white/[0.025] text-silver-400 hover:border-white/20 hover:text-white"
                    )}
                    aria-pressed={filter === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>

          <Reveal delay={80}>
            <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[linear-gradient(120deg,rgba(14,30,50,0.7),rgba(6,12,21,0.8))] px-5 py-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ice-400/20 bg-ice-400/10">
                  <Sparkles className="h-4 w-4 text-ice-300" />
                </span>
                <p className="text-center text-[11.5px] text-silver-400 sm:text-left">
                  <span className="font-medium text-silver-200">¿No sabes cuál elegir?</span> Deja que EBMG Bot 360
                  te recomiende una ruta en menos de un minuto.
                </p>
              </div>
              <button type="button" onClick={onOpenAssistant} className="btn btn-secondary btn-sm">
                <Sparkles className="h-3.5 w-3.5 text-ice-300" /> Hablar con el asistente
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <Reveal delay={index * 55}>
      <article
        className={cn(
          "card-hover group flex h-full flex-col rounded-[22px] border bg-[linear-gradient(160deg,rgba(13,26,43,0.85),rgba(6,12,21,0.94))] p-5",
          course.featured ? "border-brand-400/25" : "border-white/[0.08]"
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-ice-300">
              {course.category === "IA" ? <Sparkles className="h-3.5 w-3.5" /> : course.category === "Programación" ? <Layers className="h-3.5 w-3.5" /> : <PenTool className="h-3.5 w-3.5" />}
            </span>
            <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-silver-500">{course.category}</span>
          </div>
          {course.featured && (
            <span className="rounded-full border border-ice-400/20 bg-ice-400/[0.08] px-2 py-1 font-mono text-[6.5px] uppercase tracking-[0.12em] text-ice-300">
              Recomendado
            </span>
          )}
        </div>
        <h4 className="mt-4 font-display text-[18px] font-medium leading-tight tracking-tight text-silver-100">
          {course.title}
        </h4>
        <p className="mt-2 text-[11px] leading-relaxed text-silver-400">{course.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="chip">
            <BarChart3 className="h-2.5 w-2.5 text-silver-500" /> {course.level}
          </span>
          <span className="chip">
            <Clock className="h-2.5 w-2.5 text-silver-500" /> {course.duration}
          </span>
          <span className="chip">
            <Play className="h-2.5 w-2.5 text-silver-500" /> {course.format}
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
          <p className="font-mono text-[7px] uppercase tracking-[0.15em] text-mint-400">Sales con</p>
          <p className="mt-1 text-[10.5px] leading-relaxed text-silver-300">{course.outcome}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-silver-500">Cupos limitados</span>
          <ArrowLink href={wa(course.message)}>Solicitar temario</ArrowLink>
        </div>
      </article>
    </Reveal>
  );
}

/* ------------------------------ ACADEMIC ------------------------------ */

const ACADEMIC_SERVICES = [
  { icon: FileText, title: "Asesoría y estructura", copy: "Metodología, índice, coherencia argumental y normas de tu institución." },
  { icon: Presentation, title: "Diapositivas de defensa", copy: "Del documento denso a una presentación que se entiende y convence." },
  { icon: BookOpen, title: "Recursos visuales", copy: "Infografías, mapas mentales, diagramas y material de estudio." },
  { icon: Layers, title: "Proyectos tecnológicos", copy: "Prototipos, documentación y comunicación de proyectos científicos." },
];

export function Academic() {
  return (
    <section id="academico" className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <SectionHead
              eyebrow="Soporte académico"
              index="04"
              title={
                <>
                  Tu investigación merece
                  <br />
                  <span className="text-silver-400">una presentación a su altura.</span>
                </>
              }
              copy="Has invertido meses en investigar. Te ayudamos a que tu esfuerzo se entienda, se vea profesional y llegue con claridad al jurado."
            />

            <div className="mt-7 flex flex-wrap gap-1.5">
              {["Bachillerato", "Universitario", "Postgrado", "Proyectos científicos"].map((tag) => (
                <span key={tag} className="chip border-white/[0.1] px-2.5 py-1 text-[9.5px]">{tag}</span>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {ACADEMIC_SERVICES.map((service) => (
                <div key={service.title} className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-500/10">
                    <service.icon className="h-3.5 w-3.5 text-ice-300" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-silver-200">{service.title}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-silver-500">{service.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-ice-400/[0.12] bg-ice-400/[0.035] p-3.5">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ice-300" />
              <p className="text-[10px] leading-relaxed text-silver-400">
                <span className="font-medium text-silver-200">Integridad académica primero:</span> trabajamos contigo
                en estructura, asesoría y diseño. La autoría, el criterio y la investigación siempre son tuyos.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={wa(
                  "Hola, EBMG 360 Digital 👋 Necesito apoyo académico.\n\n• Tipo de trabajo: [tesis / monografía / proyecto tecnológico / científico]\n• Tema: [tema]\n• Carrera y nivel: [carrera / bachillerato / universitario / postgrado]\n• Universidad y normas: [APA 7 / otra]\n• Fecha de entrega o defensa: [fecha]\n• Apoyo requerido: [estructura / asesoría / diapositivas / infografías]\n\n¿Podemos revisarlo?"
                )}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary"
              >
                <WhatsAppIcon className="h-4 w-4" /> Enviar mi tema por WhatsApp
              </a>
              <a href="#proceso" className="btn btn-ghost">
                Cómo trabajamos <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[34px] bg-brand-500/[0.08] blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-ink-900">
                <img
                  src="/images/academic-visual.jpg"
                  alt="Presentaciones académicas profesionales con gráficos y visualizaciones"
                  className="h-[340px] w-full object-cover sm:h-[420px]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/35 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/[0.12] bg-ink-950/65 px-3 py-1.5 backdrop-blur">
                  <span className="badge-dot" />
                  <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-silver-300">Presentación de defensa</span>
                </div>
                <div className="absolute -right-6 bottom-16 w-[230px] rotate-[2deg] animate-float-soft rounded-xl border border-white/[0.14] bg-[linear-gradient(155deg,rgba(15,31,52,0.97),rgba(6,13,23,0.97))] p-4 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-silver-500">Capítulo 03</span>
                    <span className="rounded-full bg-mint-400/10 px-1.5 py-0.5 font-mono text-[6px] text-mint-400">Listo</span>
                  </div>
                  <p className="mt-2 font-display text-[13px] font-medium leading-tight text-white">Resultados que hablan.</p>
                  <div className="mt-3 flex h-14 items-end gap-1.5">
                    {[35, 58, 47, 75, 66, 92, 80].map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-sm bg-gradient-to-t from-brand-600 to-ice-400"
                        style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[5.5px] uppercase tracking-wider text-silver-500">
                    <span>Método</span>
                    <span>Hallazgos</span>
                    <span>Impacto</span>
                  </div>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.1] bg-ink-950/70 p-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/15">
                      <GraduationCap className="h-3.5 w-3.5 text-ice-300" />
                    </span>
                    <div>
                      <p className="text-[9.5px] font-semibold text-silver-100">Defensa preparada</p>
                      <p className="font-mono text-[6.5px] uppercase tracking-wider text-silver-500">Estructura · Visual · Ensayo</p>
                    </div>
                  </div>
                  <span className="chip border-white/[0.1] text-[7px]">APA 7</span>
                </div>
              </div>
              <div className="absolute -left-4 top-[58%] hidden rotate-[-3deg] rounded-xl border border-white/[0.12] bg-ink-850/95 px-3 py-2.5 shadow-xl backdrop-blur-md sm:block">
                <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-silver-500">Formato visual</p>
                <p className="mt-1 text-[10px] font-semibold text-silver-100">Claro, sobrio, memorable.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
