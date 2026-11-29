import { useState } from "react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Sparkles, X } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT, GENERAL_MESSAGE, SERVICES, wa } from "../data";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./ui";
import { cn } from "../utils/cn";

const LEGAL = {
  privacidad: {
    title: "Política de privacidad",
    body: [
      "EBMG 360 Digital recibe únicamente los datos que decides compartir a través de WhatsApp, Instagram, TikTok o el formulario de esta web: nombre, medio de contacto y descripción de tu necesidad.",
      "Usamos esa información para responder a tu solicitud, preparar una propuesta y dar seguimiento a la conversación. No vendemos ni compartimos tus datos con terceros ajenos al proyecto.",
      "El asistente virtual puede procesar tu conversación mediante servicios de inteligencia artificial. No solicites ni compartas datos sensibles, documentos de identidad, información bancaria o datos de salud.",
      "Puedes pedir la corrección o eliminación de tus datos escribiendo al WhatsApp oficial. Para proyectos con estudiantes menores de edad, solicitamos la participación y consentimiento de un representante.",
      "Este sitio puede usar herramientas de analítica para entender qué contenidos resultan útiles. Puedes contactarnos para cualquier consulta relacionada con tus datos.",
    ],
  },
  terminos: {
    title: "Términos de servicio",
    body: [
      "Las soluciones, plazos e inversiones se confirman siempre en una propuesta personalizada. La información de este sitio es orientativa y no constituye una cotización final.",
      "Cada proyecto inicia con un diagnóstico, un alcance escrito y las condiciones de pago acordadas. Los cambios fuera del alcance se presupuestan por separado.",
      "El acompañamiento académico de EBMG 360 Digital se limita a orientación metodológica, estructura y diseño de recursos visuales. No realizamos suplantación académica, no redactamos trabajos para presentarlos como propios y no garantizamos calificaciones ni aprobación por parte de ninguna institución.",
      "Los cursos son materiales educativos originales de EBMG 360 Digital. No está permitida su reventa, distribución pública o uso para entrenar productos comerciales sin autorización escrita.",
      "Los nombres de proyectos y testimonios de este sitio se presentan como referencias del tipo de trabajo. La disponibilidad y los resultados varían según el contexto de cada marca.",
    ],
  },
};

export function Footer() {
  const [legal, setLegal] = useState<keyof typeof LEGAL | null>(null);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-ink-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-20 left-1/2 h-[360px] w-[700px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-12 top-12 hidden select-none font-display text-[200px] font-bold italic leading-none text-white/[0.018] lg:block">
        360
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#top" aria-label="EBMG 360 Digital — inicio">
              <Logo size="md" />
            </a>
            <p className="mt-6 max-w-xs text-[13px] leading-relaxed text-silver-400">
              Todo tu ecosistema digital en una sola dirección: 360°. Estrategia, web, IA, diseño y
              formación para marcas que quieren avanzar de verdad.
            </p>
            <a
              href={wa(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary btn-sm mt-6"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Diagnóstico gratis
            </a>
            <div className="mt-6 flex items-center gap-2.5">
              <span className="badge-dot" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-silver-400">
                Disponibles para nuevos proyectos
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-silver-500">
              Soluciones
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id === "academico" ? "academico" : service.id === "academia" ? "academia" : service.id === "diseno" ? "servicios" : "servicios"}`}
                    className="group inline-flex items-center gap-1 text-[12.5px] text-silver-400 transition hover:text-white"
                  >
                    {service.title}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-silver-500">
              Explora
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Portafolio", href: "#portafolio" },
                { label: "Proceso 360°", href: "#proceso" },
                { label: "Asistente IA", href: "#asistente" },
                { label: "Preguntas frecuentes", href: "#faq" },
                { label: "Hablemos", href: "#contacto" },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[12.5px] text-silver-400 transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/estrategia"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ice-300/80 transition hover:text-ice-300"
                >
                  <Sparkles className="h-3 w-3" />
                  Blueprint 360°
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-silver-500">
              Hablemos directo
            </h3>
            <a
              href={wa(GENERAL_MESSAGE)}
              target="_blank"
              rel="noreferrer noopener"
              className="group mt-4 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition hover:border-mint-400/25 hover:bg-mint-400/[0.04]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-400/10 text-mint-400">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span className="flex-1">
                <span className="block font-mono text-[8.5px] uppercase tracking-[0.16em] text-silver-500">
                  WhatsApp directo
                </span>
                <span className="mt-0.5 block text-[13px] font-semibold text-silver-200">
                  {CONTACT.whatsappDisplay}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-silver-500 transition group-hover:text-mint-400" />
            </a>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <InstagramIcon className="h-4 w-4 text-silver-400 transition group-hover:text-white" />
                <span className="mt-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-silver-500">Instagram</span>
                <span className="mt-0.5 block truncate text-[11px] font-medium text-silver-300">
                  {CONTACT.instagramHandle}
                </span>
              </a>
              <a
                href={CONTACT.tiktokUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <TikTokIcon className="h-4 w-4 text-silver-400 transition group-hover:text-white" />
                <span className="mt-2 block font-mono text-[8px] uppercase tracking-[0.12em] text-silver-500">TikTok</span>
                <span className="mt-0.5 block truncate text-[11px] font-medium text-silver-300">
                  {CONTACT.tiktokHandle}
                </span>
              </a>
            </div>

            <div className="mt-4 space-y-1.5 text-[11px] text-silver-500">
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3 shrink-0" /> {CONTACT.location}
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="h-3 w-3 shrink-0" /> Respuesta objetivo en 24 h
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] text-silver-500">
            © {year} EBMG 360 Digital. Todos los derechos reservados. Hecho con estrategia y criterio humano.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegal("privacidad")}
              className="text-[10.5px] text-silver-500 transition hover:text-silver-200"
            >
              Privacidad
            </button>
            <button
              type="button"
              onClick={() => setLegal("terminos")}
              className="text-[10.5px] text-silver-500 transition hover:text-silver-200"
            >
              Términos
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-[10.5px] text-silver-500 transition hover:text-silver-200"
            >
              Volver arriba <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {legal && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-ink-950/80 p-0 backdrop-blur-md sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={LEGAL[legal].title}>
          <button type="button" className="absolute inset-0" aria-label="Cerrar" onClick={() => setLegal(null)} />
          <div className={cn("relative max-h-[86vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-6 shadow-2xl sm:rounded-3xl sm:p-8", "noise")}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Documento informativo</p>
                <h3 className="h3 mt-2 text-2xl">{LEGAL[legal].title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLegal(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-silver-300 hover:bg-white/10"
                aria-label="Cerrar documento"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 space-y-3.5">
              {LEGAL[legal].body.map((paragraph, i) => (
                <p key={i} className="text-[12.5px] leading-relaxed text-silver-400">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="mt-6 border-t border-white/[0.08] pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-silver-500">
              Última actualización · {year} · EBMG 360 Digital
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}

export function FloatingWhatsApp({ hidden = false }: { hidden?: boolean }) {
  if (hidden) return null;
  return (
    <a
      href={wa(GENERAL_MESSAGE)}
      target="_blank"
      rel="noreferrer noopener"
      className="group fixed bottom-[92px] right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-mint-400/40 bg-[linear-gradient(145deg,#31e3a2,#12b87c)] text-[#03130c] shadow-[0_12px_36px_-10px_rgba(30,214,148,0.65)] transition hover:scale-105 hover:shadow-[0_16px_44px_-10px_rgba(30,214,148,0.9)] sm:bottom-[102px] sm:right-6"
      aria-label="Escribir por WhatsApp a EBMG 360 Digital"
    >
      <span className="absolute inset-0 rounded-full bg-mint-400/30 animate-pulse-ring" aria-hidden="true" />
      <WhatsAppIcon className="relative h-[22px] w-[22px]" />
      <span className="pointer-events-none absolute right-full mr-3 hidden items-center whitespace-nowrap rounded-lg border border-white/10 bg-ink-850 px-3 py-2 text-[11px] font-medium text-silver-200 opacity-0 shadow-xl transition group-hover:opacity-100 md:flex">
        ¿Hablamos por WhatsApp?
      </span>
    </a>
  );
}
