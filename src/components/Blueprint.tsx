import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Layers,
  MessageSquare,
  Palette,
  Printer,
  Sparkles,
  Target,
} from "lucide-react";
import { Logo } from "./Logo";
import { CopyButton, InstagramIcon, TikTokIcon, WhatsAppIcon } from "./ui";
import { CONTACT, MESSAGE_TEMPLATES, SOCIAL_BIOS, wa } from "../data";
import { cn } from "../utils/cn";
import { BPTitle, CopyRow, Panel } from "./blueprint/BlueprintUI";
import { AssistantSpec, StackSpec, UIUXSpec } from "./blueprint/BlueprintSpecs";

const TABS = [
  { id: "identidad", number: "01", label: "Identidad & Copy", short: "Identidad", icon: Sparkles },
  { id: "mensajes", number: "02", label: "Guiones WhatsApp", short: "Mensajes", icon: MessageSquare },
  { id: "asistente", number: "03", label: "Asistente IA", short: "Asistente", icon: Bot },
  { id: "uiux", number: "04", label: "Guía UI/UX", short: "Diseño", icon: Palette },
  { id: "stack", number: "05", label: "Stack & Crecimiento", short: "Stack", icon: Layers },
] as const;

type TabId = (typeof TABS)[number]["id"];

function getInitialTab(): TabId {
  if (typeof window === "undefined") return "identidad";
  const segments = window.location.hash.split("/");
  const match = TABS.find((tab) => tab.id === segments[2]);
  return match ? match.id : "identidad";
}

export function Blueprint() {
  const [active, setActive] = useState<TabId>(getInitialTab);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const activeIndex = TABS.findIndex((tab) => tab.id === active);

  const selectTab = (id: TabId) => {
    setActive(id);
    window.history.replaceState(null, "", `#/estrategia/${id}`);
    const content = document.getElementById("bp-content");
    if (content) content.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-ink-950 pb-16">
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-ink-950/88 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <a
              href="#/"
              className="group inline-flex items-center gap-2 text-[11px] font-medium text-silver-400 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Volver al sitio</span>
            </a>
            <span className="h-5 w-px bg-white/10" />
            <a href="#/" aria-label="EBMG 360 Digital">
              <Logo size="sm" />
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-ice-400/20 bg-ice-400/[0.06] px-3 py-1.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-ice-300 md:inline-flex">
              <span className="badge-dot" /> Documento estratégico
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 font-mono text-[7.5px] uppercase tracking-[0.1em] text-silver-400 transition hover:text-white"
            >
              <Printer className="h-3 w-3" /> <span className="hidden sm:inline">Imprimir</span>
            </button>
            <a href={wa()} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-sm">
              <WhatsAppIcon className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Hablemos</span>
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.22] mask-fade" />
        <div className="pointer-events-none absolute -right-20 top-0 h-[360px] w-[360px] rounded-full bg-brand-500/[0.13] blur-[110px]" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-brand-400/20 bg-brand-500/10 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-[0.14em] text-brand-300">
                  Blueprint 360°
                </span>
                <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-silver-500">
                  Estrategia · Contenido · Tecnología
                </span>
              </div>
              <h1 className="h2 mt-5 max-w-3xl text-balance text-[34px] sm:text-[52px]">
                Detrás de cada 360°,
                <br />
                <span className="text-gradient">hay una decisión.</span>
              </h1>
              <p className="lead mt-5 max-w-2xl">
                La arquitectura completa de EBMG 360 Digital: posicionamiento, copy de conversión, guiones de
                contacto, especificación del asistente de voz e IA, sistema de diseño y stack recomendado.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                <a href="#bp-content" className="btn btn-primary btn-sm">
                  Explorar el blueprint <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a href="#/" className="btn btn-secondary btn-sm">
                  Ver el sitio en vivo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-silver-500">Estado del proyecto</p>
                  <span className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-wider text-mint-400">
                    <span className="h-1 w-1 rounded-full bg-mint-400" /> Documento vivo
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    { label: "Líneas de servicio", value: "05" },
                    { label: "Públicos", value: "04" },
                    { label: "Guiones base", value: "05" },
                    { label: "Rutas IA", value: "06" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">
                      <p className="font-display text-[21px] font-semibold leading-none text-silver-100">{stat.value}</p>
                      <p className="mt-1 text-[8px] leading-tight text-silver-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] text-silver-500">Canal principal</span>
                    <span className="text-[9.5px] font-medium text-silver-200">WhatsApp directo</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] text-silver-500">Contacto</span>
                    <span className="font-mono text-[8.5px] text-silver-200">{CONTACT.whatsappDisplay}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[9.5px] text-silver-500">Versión</span>
                    <span className="font-mono text-[8.5px] text-silver-200">1.0 · 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Mobile tabs */}
        <div id="bp-content" className="sticky top-[68px] z-40 -mx-5 mb-6 border-b border-white/[0.07] bg-ink-950/95 px-5 py-3 backdrop-blur-xl lg:hidden sm:-mx-8 sm:px-8">
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectTab(tab.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 text-[9.5px] font-medium transition",
                  active === tab.id
                    ? "border-brand-400/30 bg-brand-500/15 text-white"
                    : "border-white/[0.08] bg-white/[0.025] text-silver-400"
                )}
              >
                <span className="mr-1 font-mono text-[7px] text-brand-300">{tab.number}</span>
                {tab.short}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10 lg:py-12">
          <aside className="hidden lg:block">
            <div className="sticky top-[92px]">
              <p className="mb-3 px-3 font-mono text-[8px] uppercase tracking-[0.18em] text-silver-500">Índice del documento</p>
              <nav className="space-y-1" aria-label="Secciones del blueprint">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectTab(tab.id)}
                    className={cn(
                      "group flex w-full items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition",
                      active === tab.id
                        ? "border-brand-400/20 bg-brand-500/[0.08] text-white"
                        : "border-transparent text-silver-400 hover:bg-white/[0.03] hover:text-silver-200"
                    )}
                    aria-current={active === tab.id ? "page" : undefined}
                  >
                    <span className={cn("font-mono text-[7.5px]", active === tab.id ? "text-ice-300" : "text-silver-600")}>
                      {tab.number}
                    </span>
                    <span className="flex-1 text-[11px] font-medium">{tab.label}</span>
                    <tab.icon className={cn("h-3 w-3", active === tab.id ? "text-ice-300" : "text-silver-600")} />
                  </button>
                ))}
              </nav>
              <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                <Target className="h-4 w-4 text-ice-300" />
                <p className="mt-2 text-[10.5px] font-semibold text-silver-200">¿Lo llevamos a producción?</p>
                <p className="mt-1 text-[9px] leading-relaxed text-silver-500">
                  Este blueprint está diseñado para implementarse por fases. El sitio ya funciona como MVP de
                  conversión.
                </p>
                <a href={wa()} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-sm mt-3 w-full">
                  Hablemos
                </a>
              </div>
              <a href="#/" className="mt-4 inline-flex items-center gap-1.5 px-1 text-[9.5px] text-silver-500 hover:text-white">
                <ArrowLeft className="h-3 w-3" /> Volver al sitio
              </a>
            </div>
          </aside>

          <main className="min-w-0">
            {active === "identidad" && <IdentitySection />}
            {active === "mensajes" && <MessagesSection />}
            {active === "asistente" && <AssistantSpec />}
            {active === "uiux" && <UIUXSpec />}
            {active === "stack" && <StackSpec />}

            <div className="mt-10 flex flex-col items-stretch justify-between gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
              <p className="font-mono text-[7.5px] uppercase tracking-[0.15em] text-silver-500">
                Sección {TABS[activeIndex].number} de 05 · EBMG 360 Digital
              </p>
              <div className="flex items-center gap-2">
                {activeIndex > 0 && (
                  <button type="button" onClick={() => selectTab(TABS[activeIndex - 1].id)} className="btn btn-ghost btn-sm">
                    <ArrowLeft className="h-3 w-3" /> Anterior
                  </button>
                )}
                {activeIndex < TABS.length - 1 && (
                  <button type="button" onClick={() => selectTab(TABS[activeIndex + 1].id)} className="btn btn-secondary btn-sm">
                    {TABS[activeIndex + 1].short} <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>

      <footer className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="hidden h-8 w-px bg-white/10 sm:block" />
            <p className="hidden max-w-[260px] text-[9px] leading-relaxed text-silver-500 sm:block">
              Documento interno de estrategia. Reemplazar testimonios y cifras por datos verificados antes de
              publicar campañas.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer noopener" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-silver-400 hover:text-white" aria-label="Instagram">
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
            <a href={CONTACT.tiktokUrl} target="_blank" rel="noreferrer noopener" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-silver-400 hover:text-white" aria-label="TikTok">
              <TikTokIcon className="h-3.5 w-3.5" />
            </a>
            <a href={wa()} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              <WhatsAppIcon className="h-3.5 w-3.5 text-mint-400" /> {CONTACT.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------ 01 · IDENTITY ------------------------------ */

const SLOGAN = "Todo tu ecosistema digital. Una sola dirección: 360°.";
const UVP =
  "Soluciones digitales integradas para emprendedores, marcas personales y estudiantes que necesitan una presencia digital coherente, tecnología útil y acompañamiento real — sin tener que coordinar cinco proveedores distintos.";
const POSITIONING =
  "El estudio digital 360° de referencia para marcas hispanohablantes que quieren avanzar con estrategia, IA aplicada y ejecución impecable, sin sacrificar cercanía ni claridad.";
const PROMISE =
  "Convertimos ideas dispersas en un sistema digital que comunica, vende y escala. Tú pones el objetivo; nosotros conectamos la estrategia, el diseño, el código y la IA.";

const SITEMAP = `EBMG 360 Digital
└── Home /
    ├── Hero + diagnóstico  → WhatsApp
    ├── Audiencias (04)
    ├── Servicios 360° (05)
    │   ├── Web & Sistemas
    │   ├── IA & Automatización
    │   ├── Diseño & Marca
    │   ├── Academia 360°
    │   └── Apoyo Académico
    ├── Portafolio + filtros + caso
    ├── Academia 360° + 6 rutas
    ├── Apoyo académico
    ├── Proceso / Método 360°
    ├── EBMG Bot 360 (asistente)
    ├── Testimonios + compromisos
    ├── FAQ
    ├── Contacto / Brief express
    └── Footer + canales oficiales

Páginas recomendadas para la siguiente fase
├── /servicios/[slug]      → SEO y profundidad
├── /academia/[curso]      → detalle + inscripción
├── /portafolio/[caso]     → caso de estudio
├── /blog/[slug]           → autoridad temática
├── /reservar              → agenda de llamada
├── /gracias               → tracking de conversión
└── /privacidad · /terminos`;

function IdentitySection() {
  return (
    <div>
      <BPTitle
        eyebrow="01 · Identidad y copywriting"
        title="Qué decimos, a quién y por qué deberían elegirnos."
        copy="La marca no vende tecnología: vende claridad y avance. Por eso el lenguaje evita el humo, prioriza el resultado y conecta cada servicio con una decisión de negocio."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel number="1.1" label="Slogan principal" accent>
          <p className="font-display text-[26px] font-medium leading-[1.12] tracking-tight text-gradient sm:text-[32px]">
            {SLOGAN}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-silver-500">Tagline corto: “Del clic al crecimiento.”</p>
            <CopyButton text={SLOGAN} />
          </div>
        </Panel>
        <Panel number="1.2" label="Propuesta de valor única (UVP)">
          <p className="text-[12px] leading-relaxed text-silver-300">{UVP}</p>
          <div className="mt-4 flex justify-end">
            <CopyButton text={UVP} />
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel number="1.3" label="Posicionamiento">
          <p className="text-[12px] leading-relaxed text-silver-300">{POSITIONING}</p>
          <div className="mt-4 flex justify-end">
            <CopyButton text={POSITIONING} />
          </div>
        </Panel>
        <Panel number="1.4" label="Promesa central">
          <p className="text-[12px] leading-relaxed text-silver-300">{PROMISE}</p>
          <div className="mt-4 flex justify-end">
            <CopyButton text={PROMISE} />
          </div>
        </Panel>
      </div>

      <Panel number="1.5" label="Pilares de la marca" className="mt-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { title: "Claridad estratégica", copy: "Primero el problema y el objetivo. Después la herramienta." },
            { title: "Ejecución integrada", copy: "Web, diseño, IA y formación bajo una misma dirección de proyecto." },
            { title: "Tecnología con criterio", copy: "La IA no es un adorno: se usa donde ahorra tiempo o mejora una decisión." },
            { title: "Acompañamiento real", copy: "Comunicación directa, entregables visibles y autonomía al terminar." },
          ].map((pillar, index) => (
            <div key={pillar.title} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <p className="font-mono text-[7.5px] text-brand-300">0{index + 1}</p>
              <p className="mt-1.5 text-[11.5px] font-semibold text-silver-200">{pillar.title}</p>
              <p className="mt-1 text-[10px] leading-relaxed text-silver-500">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel number="1.6" label="Mapa del sitio">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-silver-500">Arquitectura actual + ruta de escalamiento</p>
            <CopyButton text={SITEMAP} />
          </div>
          <pre className="mt-3 max-h-[400px] overflow-auto rounded-xl border border-white/[0.06] bg-ink-950/55 p-3.5 font-mono text-[9px] leading-[1.85] text-silver-400">
            {SITEMAP}
          </pre>
        </Panel>
        <div className="space-y-4">
          <Panel number="1.7" label="Arquitectura de conversión">
            <div className="space-y-2.5">
              {[
                { stage: "ATRAER", title: "Contenido útil + SEO + redes", copy: "Tips de IA, web y diseño que resuelven una duda real." },
                { stage: "INTERESAR", title: "Hero con UVP y prueba", copy: "El visitante se reconoce en su audiencia y entiende el resultado." },
                { stage: "ORIENTAR", title: "Servicios + selector + asistente", copy: "La persona encuentra su ruta sin leerlo todo." },
                { stage: "CONVERTIR", title: "WhatsApp con mensaje precargado", copy: "Menos fricción, más contexto desde el primer mensaje." },
                { stage: "CALIFICAR", title: "Bot 360 + resumen al equipo", copy: "Necesidad, contacto, urgencia y servicio recomendado." },
              ].map((item, index) => (
                <div key={item.stage} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-400/20 bg-brand-500/[0.08] font-mono text-[7px] text-brand-300">
                      0{index + 1}
                    </span>
                    {index < 4 && <span className="mt-1 h-full min-h-4 w-px bg-white/[0.08]" />}
                  </div>
                  <div className="pb-2">
                    <p className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-silver-500">{item.stage}</p>
                    <p className="mt-0.5 text-[10.5px] font-medium text-silver-200">{item.title}</p>
                    <p className="mt-0.5 text-[9px] text-silver-500">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
          <Panel number="1.8" label="Tono de voz">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-mint-400/15 bg-mint-400/[0.04] p-3">
                <p className="font-mono text-[7px] uppercase tracking-wider text-mint-400">Sí</p>
                <ul className="mt-2 space-y-1 text-[9px] leading-relaxed text-silver-300">
                  <li>Directo y humano</li>
                  <li>Experto sin tecnicismos</li>
                  <li>Específico y accionable</li>
                  <li>Seguro, sin arrogancia</li>
                </ul>
              </div>
              <div className="rounded-lg border border-red-400/15 bg-red-400/[0.03] p-3">
                <p className="font-mono text-[7px] uppercase tracking-wider text-red-300">No</p>
                <ul className="mt-2 space-y-1 text-[9px] leading-relaxed text-silver-400">
                  <li>Promesas garantizadas</li>
                  <li>Jerga vacía</li>
                  <li>Presión o falsa urgencia</li>
                  <li>Precios inventados</li>
                </ul>
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <Panel number="1.9" label="Matriz de públicos y mensaje" className="mt-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { audience: "Emprendedores y empresas", pain: "Presencia digital improvisada.", promise: "Un sistema que vende y ordena la operación.", cta: "Quiero mi diagnóstico." },
            { audience: "Marcas personales", pain: "Talento invisible o inconsistente.", promise: "Una identidad que proyecta autoridad real.", cta: "Elevar mi marca." },
            { audience: "Estudiantes", pain: "Investigación valiosa mal presentada.", promise: "Claridad estructural y una defensa visual.", cta: "Preparar mi proyecto." },
            { audience: "Comunidad de aprendizaje", pain: "IA que usan sin método.", promise: "Rutas prácticas para aplicarla con criterio.", cta: "Ver temario." },
          ].map((row) => (
            <div key={row.audience} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
              <p className="text-[11px] font-semibold text-silver-100">{row.audience}</p>
              <p className="mt-1.5 text-[9.5px] text-silver-500"><span className="text-silver-300">Dolor:</span> {row.pain}</p>
              <p className="mt-1 text-[9.5px] text-silver-500"><span className="text-silver-300">Promesa:</span> {row.promise}</p>
              <p className="mt-2 font-mono text-[7.5px] uppercase tracking-[0.12em] text-ice-300">CTA → {row.cta}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel number="1.10" label="Biblioteca de copy lista para usar" className="mt-4">
        <div className="grid gap-3 lg:grid-cols-2">
          <CopyRow
            title="H1 principal"
            text="Todo tu ecosistema digital, en una sola dirección: 360°."
          />
          <CopyRow
            title="H1 alternativo (test A/B)"
            text="Tu marca no necesita más piezas. Necesita una estrategia 360°."
          />
          <CopyRow
            title="H2 de servicios"
            text="Cinco capacidades. Una sola estrategia."
          />
          <CopyRow
            title="H2 de portafolio"
            text="Ideas que se ven bien. Sistemas que funcionan."
          />
          <CopyRow
            title="H2 de Academia"
            text="Aprende IA de quien la usa todos los días."
          />
          <CopyRow
            title="H2 final de conversión"
            text="Tu siguiente paso no es una página. Es una conversación."
          />
          <CopyRow
            title="CTA primario"
            text="Quiero mi diagnóstico gratis"
          />
          <CopyRow
            title="Microcopy de reducción de riesgo"
            text="Sin compromiso. Atención directa. Respuesta objetivo en menos de 24 horas."
          />
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel number="1.11" label="Bio de Instagram">
          <p className="whitespace-pre-line text-[11px] leading-relaxed text-silver-300">{SOCIAL_BIOS.instagram}</p>
          <div className="mt-3 flex justify-end"><CopyButton text={SOCIAL_BIOS.instagram} /></div>
        </Panel>
        <Panel number="1.12" label="Bio de TikTok">
          <p className="whitespace-pre-line text-[11px] leading-relaxed text-silver-300">{SOCIAL_BIOS.tiktok}</p>
          <div className="mt-3 flex justify-end"><CopyButton text={SOCIAL_BIOS.tiktok} /></div>
        </Panel>
      </div>

      <div className="mt-4 rounded-xl border border-amber-400/15 bg-amber-400/[0.035] p-4">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-amber-300">Antes de publicar</p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-silver-400">
          Sustituir los testimonios demostrativos por declaraciones verificadas de clientes reales. Confirmar
          precios, alcance y plazos antes de mencionarlos en campañas o en el asistente. Los casos del portafolio
          están etiquetados como demostrativos.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------ 02 · MESSAGES ------------------------------ */

function MessagesSection() {
  return (
    <div>
      <BPTitle
        eyebrow="02 · Mensajes automatizados"
        title="El primer mensaje ya está escrito. Solo hay que enviarlo."
        copy="Cada enlace wa.me abre el chat oficial con el contexto correcto. Se elimina la duda de “¿qué le escribo?” y el equipo recibe un lead más fácil de calificar."
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <a href={wa()} target="_blank" rel="noreferrer noopener" className="flex items-center gap-3 rounded-xl border border-mint-400/20 bg-mint-400/[0.045] p-4 transition hover:bg-mint-400/[0.08]">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-400/15">
            <WhatsAppIcon className="h-4 w-4 text-mint-400" />
          </span>
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-silver-500">WhatsApp oficial</p>
            <p className="mt-0.5 text-[12px] font-semibold text-silver-100">{CONTACT.whatsappDisplay}</p>
          </div>
          <ArrowUpRight className="ml-auto h-4 w-4 text-mint-400" />
        </a>
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/10">
            <MessageSquare className="h-4 w-4 text-ice-300" />
          </span>
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-silver-500">Enlace base</p>
            <p className="mt-0.5 break-all font-mono text-[9px] text-silver-300">https://wa.me/{CONTACT.whatsapp}</p>
          </div>
        </div>
      </div>

      <Panel number="2.1" label="Reglas de oro del primer mensaje">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { n: "01", title: "Contexto primero", copy: "Identifica el servicio y la fuente para no reiniciar la conversación." },
            { n: "02", title: "Preguntas clave", copy: "Tema, objetivo, plazo y expectativa: lo necesario para cotizar mejor." },
            { n: "03", title: "Cierre con acción", copy: "Termina preguntando por el siguiente paso, no con un punto final." },
          ].map((rule) => (
            <div key={rule.n} className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
              <span className="font-mono text-[7px] text-brand-300">{rule.n}</span>
              <p className="mt-1.5 text-[10.5px] font-semibold text-silver-200">{rule.title}</p>
              <p className="mt-1 text-[9.5px] leading-relaxed text-silver-500">{rule.copy}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 space-y-4">
        {MESSAGE_TEMPLATES.map((template, index) => {
          const link = wa(template.text);
          return (
            <div key={template.id} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(155deg,rgba(13,28,47,0.7),rgba(6,12,21,0.88))]">
              <div className="flex flex-col gap-3 border-b border-white/[0.07] p-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[8px] text-brand-300">2.{index + 2}</span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[6.5px] uppercase tracking-[0.12em] text-silver-500">
                      {template.audience}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-[16px] font-medium tracking-tight text-silver-100">{template.label}</h3>
                  <p className="mt-1 text-[10px] text-silver-500">{template.description}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <CopyButton text={template.text} label="Copiar texto" />
                  <a href={link} target="_blank" rel="noreferrer noopener" className="btn btn-whatsapp btn-sm">
                    <WhatsAppIcon className="h-3.5 w-3.5" /> Probar enlace
                  </a>
                </div>
              </div>
              <div className="p-5">
                <pre className="whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-ink-950/60 p-3.5 font-sans text-[10.5px] leading-relaxed text-silver-300">
                  {template.text}
                </pre>
                <details className="group mt-2.5">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-silver-500 hover:text-silver-300">
                    <ArrowRight className="h-2.5 w-2.5 transition group-open:rotate-90" /> Ver URL completa con texto codificado
                  </summary>
                  <div className="mt-2 flex items-start gap-2 rounded-lg border border-white/[0.06] bg-ink-950/55 p-2.5">
                    <code className="min-w-0 flex-1 break-all font-mono text-[8px] leading-relaxed text-silver-500">{link}</code>
                    <CopyButton text={link} label="URL" />
                  </div>
                </details>
              </div>
            </div>
          );
        })}
      </div>

      <Panel number="2.7" label="Secuencia de seguimiento (sin sonar desesperado)" className="mt-4">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { time: "24 horas", title: "Confirmar recepción", copy: "“Hola, [nombre]. Soy [persona] de EBMG. Ya revisé tu mensaje sobre [necesidad]. ¿Te viene bien que te comparta dos opciones de alcance?”" },
            { time: "Día 3", title: "Aportar valor", copy: "“Te dejo un ejemplo parecido a lo que buscas y una recomendación concreta para tu caso. Sin compromiso: si te sirve, avanzamos.”" },
            { time: "Día 7", title: "Cerrar el ciclo", copy: "“Para no llenar tu chat, dejo tu consulta en pausa. Cuando quieras retomarla, aquí estaré. ¿La mantenemos abierta o la cerramos por ahora?”" },
          ].map((step) => (
            <div key={step.time} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-ice-300">{step.time}</p>
              <p className="mt-1.5 text-[10.5px] font-semibold text-silver-200">{step.title}</p>
              <p className="mt-1.5 text-[9.5px] leading-relaxed text-silver-500">{step.copy}</p>
              <div className="mt-2"><CopyButton text={step.copy} label="Copiar" /></div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel number="2.8" label="Mensaje para Instagram / TikTok">
          <p className="text-[10px] text-silver-500">
            Las plataformas no permiten precargar un DM desde un enlace externo. La estrategia correcta es
            dirigir al perfil y facilitar el copiado, o llevar el tráfico al WhatsApp con mensaje.
          </p>
          <div className="mt-3 rounded-lg border border-white/[0.06] bg-ink-950/55 p-3">
            <p className="whitespace-pre-line text-[10.5px] leading-relaxed text-silver-300">
              {MESSAGE_TEMPLATES.find((m) => m.id === "social")?.text}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              <InstagramIcon className="h-3.5 w-3.5" /> Abrir Instagram
            </a>
            <a href={CONTACT.tiktokUrl} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              <TikTokIcon className="h-3.5 w-3.5" /> Abrir TikTok
            </a>
          </div>
        </Panel>
        <Panel number="2.9" label="Bio y enlace único">
          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-silver-500">Instagram</p>
          <p className="mt-1 text-[10px] leading-relaxed text-silver-300">{SOCIAL_BIOS.instagram}</p>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-ink-950/55 px-3 py-2.5">
            <span className="truncate font-mono text-[8px] text-silver-400">{wa()}</span>
            <CopyButton text={wa()} label="Link" />
          </div>
          <p className="mt-3 text-[9px] leading-relaxed text-silver-500">
            Usar el enlace de WhatsApp con un mensaje general en la bio. En TikTok, añadir el mismo destino en el
            perfil y fijar un video con la oferta de diagnóstico gratuito.
          </p>
        </Panel>
      </div>
    </div>
  );
}


