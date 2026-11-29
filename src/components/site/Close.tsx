import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BadgeCheck,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  LockKeyhole,
  MessageCircle,
  Mic,
  Minus,
  Plus,
  Send,
  Sparkles,
  Star,
  UserRoundCheck,
} from "lucide-react";
import {
  COMMITMENTS,
  CONTACT,
  FAQS,
  GENERAL_MESSAGE,
  SERVICES,
  TESTIMONIALS,
  wa,
} from "../../data";
import {
  InstagramIcon,
  Reveal,
  SectionHead,
  TikTokIcon,
  WhatsAppIcon,
} from "../ui";
import { LogoMark } from "../Logo";
import { cn } from "../../utils/cn";

/* ------------------------------ AI ASSISTANT SECTION ------------------------------ */

const ASSISTANT_FEATURES = [
  {
    icon: AudioLines,
    title: "Texto y voz",
    copy: "Escribe o dicta. El asistente escucha, transcribe y responde en español.",
  },
  {
    icon: UserRoundCheck,
    title: "Califica al instante",
    copy: "Detecta necesidad, contexto, urgencia y recomienda el servicio exacto.",
  },
  {
    icon: ClipboardCheck,
    title: "Traspaso sin fricción",
    copy: "Prepara un resumen y abre WhatsApp con el mensaje listo para enviar.",
  },
  {
    icon: Clock3,
    title: "Disponible 24/7",
    copy: "Tu primer asesor nunca duerme. El equipo humano entra cuando toca.",
  },
];

export function AssistantSection({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  return (
    <section id="asistente" className="relative overflow-hidden border-y border-white/[0.055] py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(21,86,190,0.18),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12] mask-fade" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <SectionHead
              eyebrow="Asistente virtual 360°"
              index="05"
              title={
                <>
                  Responde, orienta y convierte.
                  <br />
                  <span className="text-gradient">A cualquier hora.</span>
                </>
              }
              copy="EBMG Bot 360 es el primer consultor de tu próxima solución. Conversa contigo, entiende qué necesitas y entrega al equipo un resumen listo para trabajar."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {ASSISTANT_FEATURES.map((feature) => (
                <div key={feature.title} className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-400/15 bg-brand-500/[0.08] text-ice-300">
                    <feature.icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-semibold text-silver-200">{feature.title}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-silver-500">{feature.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={onOpenAssistant} className="btn btn-primary">
                <Mic className="h-4 w-4" /> Probar a EBMG Bot 360
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <a href="#/estrategia" className="btn btn-secondary">
                Ver la arquitectura
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="mt-4 flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-silver-500">
              <LockKeyhole className="h-3 w-3" /> Web Speech API · Calificación de leads · WhatsApp handoff
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="relative mx-auto max-w-[490px]">
              <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-brand-500/[0.12] blur-3xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-white/[0.12] bg-[linear-gradient(160deg,rgba(13,29,49,0.97),rgba(5,11,20,0.98))] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.85)]">
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-ice-400/10 blur-[70px]" />
                <div className="relative flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="relative">
                      <LogoMark className="h-9 w-9" />
                      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink-900 bg-mint-400" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold tracking-tight text-silver-100">EBMG Bot 360</p>
                      <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-mint-400">
                        Asesor IA · En línea
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5">
                    <Mic className="h-3 w-3 text-ice-300" />
                    <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-silver-400">Voz</span>
                  </div>
                </div>

                <div className="relative space-y-3 p-5">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand-400/20 bg-brand-500/15">
                      <Sparkles className="h-3 w-3 text-ice-300" />
                    </span>
                    <div className="rounded-xl rounded-tl-sm border border-white/[0.07] bg-white/[0.045] px-3 py-2.5">
                      <p className="text-[10.5px] leading-relaxed text-silver-300">
                        ¡Hola! 👋 Soy EBMG Bot 360. ¿Qué quieres lograr hoy: una web, aplicar IA, diseñar tu
                        marca o preparar un proyecto académico?
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="rounded-xl rounded-tr-sm bg-brand-500 px-3 py-2.5 shadow-[0_8px_24px_-12px_rgba(31,111,255,0.8)]">
                      <p className="text-[10.5px] leading-relaxed text-white">Quiero una web que venda más.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand-400/20 bg-brand-500/15">
                      <Sparkles className="h-3 w-3 text-ice-300" />
                    </span>
                    <div className="rounded-xl rounded-tl-sm border border-white/[0.07] bg-white/[0.045] px-3 py-2.5">
                      <p className="text-[10.5px] leading-relaxed text-silver-300">
                        Perfecto. Te recomiendo <span className="font-semibold text-ice-300">Web + IA</span>. ¿Me
                        dices tu nombre y el tipo de negocio?
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pl-8">
                    {["Negocio local", "Marca personal", "Tienda online"].map((reply) => (
                      <span key={reply} className="rounded-full border border-white/[0.1] bg-white/[0.035] px-2.5 py-1 text-[8.5px] text-silver-400">
                        {reply}
                      </span>
                    ))}
                  </div>

                  <div className="ml-8 mt-2 flex items-center gap-2 rounded-xl border border-mint-400/20 bg-mint-400/[0.06] p-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-400/15">
                      <Check className="h-3 w-3 text-mint-400" />
                    </span>
                    <div className="flex-1">
                      <p className="text-[9px] font-semibold text-silver-100">Lead calificado</p>
                      <p className="font-mono text-[6.5px] uppercase tracking-wider text-silver-500">Listo para WhatsApp</p>
                    </div>
                    <WhatsAppIcon className="h-4 w-4 text-mint-400" />
                  </div>
                </div>

                <div className="relative border-t border-white/[0.07] bg-white/[0.02] p-3.5">
                  <button
                    type="button"
                    onClick={onOpenAssistant}
                    className="group flex w-full items-center gap-2 rounded-xl border border-white/[0.09] bg-ink-950/55 px-3 py-2.5 text-left"
                  >
                    <span className="flex-1 text-[10px] text-silver-500">Escribe o dicta tu respuesta…</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500/20 text-ice-300">
                      <Mic className="h-3 w-3" />
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-white transition group-hover:bg-brand-400">
                      <Send className="h-2.5 w-2.5" />
                    </span>
                  </button>
                  <p className="mt-2 text-center font-mono text-[6.5px] uppercase tracking-[0.14em] text-silver-600">
                    Asistente IA · Atención humana por WhatsApp
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="absolute -left-4 top-[38%] hidden items-center gap-2 rounded-full border border-white/[0.13] bg-ink-850/95 py-2 pl-2 pr-3 shadow-xl backdrop-blur-md transition hover:border-ice-400/40 lg:flex"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ice-400/10">
                  <AudioLines className="h-3 w-3 text-ice-300" />
                </span>
                <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-silver-300">Habla conmigo</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ TESTIMONIALS ------------------------------ */

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-brand-600/[0.07] blur-[130px]" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHead
              eyebrow="Confianza 360°"
              index="06"
              title={
                <>
                  La confianza también
                  <br />
                  <span className="text-silver-400">se diseña.</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="max-w-[360px] text-[12px] leading-relaxed text-silver-400 lg:ml-auto">
              Cada proyecto empieza con una conversación honesta y termina con un sistema que puedes usar con
              autonomía. Esto es lo que se llevan nuestros clientes.
            </p>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
            {COMMITMENTS.map((item) => (
              <div key={item.value} className="bg-ink-900/95 px-4 py-5 text-center sm:text-left">
                <p className="font-display text-[26px] font-semibold leading-none tracking-tight text-gradient-blue">{item.value}</p>
                <p className="mt-2 text-[9.5px] leading-relaxed text-silver-500">{item.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 80}>
              <figure
                className={cn(
                  "card-hover relative flex h-full flex-col rounded-[22px] border p-6",
                  index === 0
                    ? "border-brand-400/20 bg-[linear-gradient(155deg,rgba(18,40,68,0.85),rgba(6,13,23,0.94))]"
                    : "border-white/[0.08] bg-[linear-gradient(160deg,rgba(13,26,43,0.72),rgba(6,12,21,0.9))]"
                )}
              >
                <span className="absolute right-5 top-4 font-display text-[54px] font-bold leading-none text-white/[0.055]">“</span>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-ice-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                  <span className="chip text-[8px]">{testimonial.tag}</span>
                </div>
                <blockquote className="mt-4 flex-1 text-[12px] leading-relaxed text-silver-300">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[radial-gradient(circle_at_30%_20%,#22446c,#0a1624_75%)] font-mono text-[9px] font-semibold text-ice-200">
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold text-silver-100">{testimonial.name}</p>
                    <p className="text-[9.5px] text-silver-500">{testimonial.role}</p>
                  </div>
                  <BadgeCheck className="ml-auto h-4 w-4 text-brand-400/70" />
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex justify-center">
            <a
              href={wa("Hola, EBMG 360 Digital 👋 Quiero ser el próximo caso de éxito. Mi proyecto es [tipo de proyecto] y busco [objetivo]. ¿Podemos conversar sobre cómo trabajan?")}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 text-[11px] font-medium text-silver-400 transition hover:text-white"
            >
              Quiero que mi marca sea la próxima historia
              <ArrowUpRight className="h-3 w-3 text-ice-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <p className="mt-3 text-center text-[8.5px] leading-relaxed text-silver-600">
            Testimonios representativos del tipo de acompañamiento. Los resultados reales se comparten con
            autorización de cada cliente.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ FAQ ------------------------------ */

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden border-t border-white/[0.055] py-20 lg:py-28">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHead
                eyebrow="Antes de empezar"
                index="07"
                title={
                  <>
                    Las preguntas
                    <br />
                    <span className="text-silver-400">que sí importan.</span>
                  </>
                }
                copy="Claridad desde el primer minuto. Si tu duda no está aquí, pregúntale al asistente o escríbenos directo."
              />
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={wa("Hola, EBMG 360 Digital 👋 Tengo una pregunta antes de empezar. Me gustaría saber [tu pregunta]. ¿Me orientan?")}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-secondary btn-sm"
                >
                  <WhatsAppIcon className="h-4 w-4 text-mint-400" /> Preguntar por WhatsApp
                </a>
              </div>
              <div className="mt-8 hidden items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 lg:flex">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/10">
                  <MessageCircle className="h-4 w-4 text-ice-300" />
                </span>
                <div>
                  <p className="text-[10.5px] font-semibold text-silver-200">Hablas con personas, no con tickets.</p>
                  <p className="mt-0.5 text-[9.5px] text-silver-500">Atención directa, clara y sin compromiso.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="space-y-2.5">
              {FAQS.map((faq, index) => {
                const isOpen = open === index;
                return (
                  <Reveal key={faq.q} delay={index * 40}>
                    <div
                      className={cn(
                        "overflow-hidden rounded-xl border transition-colors duration-300",
                        isOpen
                          ? "border-brand-400/20 bg-[linear-gradient(145deg,rgba(16,33,55,0.8),rgba(6,12,21,0.9))]"
                          : "border-white/[0.07] bg-white/[0.022] hover:border-white/[0.13]"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
                        aria-expanded={isOpen}
                      >
                        <span className="font-mono text-[8px] tracking-[0.12em] text-silver-500">0{index + 1}</span>
                        <span className={cn("flex-1 text-[12.5px] font-medium leading-snug", isOpen ? "text-white" : "text-silver-200")}>
                          {faq.q}
                        </span>
                        <span
                          className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition",
                            isOpen ? "border-brand-400/30 bg-brand-500/15 text-ice-300" : "border-white/10 text-silver-400"
                          )}
                        >
                          {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        </span>
                      </button>
                      <div
                        className={cn(
                          "grid transition-all duration-300 ease-in-out",
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="px-4 pb-4 pl-11 text-[11.5px] leading-relaxed text-silver-400 sm:px-5 sm:pl-12">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ CONTACT / BRIEF ------------------------------ */

export function Contact({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  const [form, setForm] = useState({ name: "", contact: "", service: "", brief: "" });
  const [error, setError] = useState("");
  const [sentLink, setSentLink] = useState("");

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.brief.trim()) {
      setError("Completa tu nombre, un medio de contacto y una breve descripción para preparar tu resumen.");
      return;
    }
    const message = `Hola, EBMG 360 Digital 👋 Soy ${form.name.trim()}. Vengo desde el sitio web y quiero solicitar orientación.\n\n• Necesito: ${form.service || "Orientación general"}\n• Mi objetivo: ${form.brief.trim()}\n• Contacto: ${form.contact.trim()}\n\n¿Cuál es el siguiente paso?`;
    const link = wa(message);
    setSentLink(link);
    setError("");
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="relative overflow-hidden py-20 lg:py-28">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal>
          <div className="noise relative overflow-hidden rounded-[30px] border border-white/[0.1] bg-[linear-gradient(150deg,#0c1d33_0%,#071322_45%,#050b13_100%)]">
            <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.12]" />
            <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-brand-500/[0.18] blur-[110px]" />
            <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[320px] w-[320px] rounded-full bg-ice-500/[0.07] blur-[100px]" />
            <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-mint-400/20 bg-mint-400/[0.06] px-3 py-1.5">
                  <span className="badge-dot" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-mint-400">
                    Diagnóstico gratis · Sin compromiso
                  </span>
                </div>
                <h2 className="h2 mt-5 max-w-[520px] text-balance">
                  Tu siguiente paso no es una página.
                  <br />
                  <span className="text-gradient-blue">Es una conversación.</span>
                </h2>
                <p className="lead mt-4 max-w-[460px]">
                  Cuéntanos qué necesitas y te decimos, con honestidad, cuál es la solución que más te conviene.
                  Sin compromiso. Sin vender por vender.
                </p>

                <div className="mt-6 space-y-2">
                  {[
                    "Diagnóstico de 20 minutos con una persona real.",
                    "Recomendación exacta y estimación de tiempos.",
                    "Siguiente paso claro: propuesta, llamada o recurso.",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[11.5px] text-silver-300">
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500/15">
                        <Check className="h-2.5 w-2.5 text-ice-300" />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-2.5">
                  <a
                    href={wa(GENERAL_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.035] p-3.5 transition hover:border-mint-400/30 hover:bg-mint-400/[0.04]"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-mint-400/10 text-mint-400">
                      <WhatsAppIcon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="flex-1">
                      <p className="font-mono text-[7.5px] uppercase tracking-[0.15em] text-silver-500">WhatsApp directo</p>
                      <p className="mt-0.5 text-[12px] font-semibold text-silver-100">{CONTACT.whatsappDisplay}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-silver-500 transition group-hover:text-mint-400" />
                  </a>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <a
                      href={CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.035] p-3.5 transition hover:border-white/20 hover:bg-white/[0.06]"
                    >
                      <InstagramIcon className="h-4 w-4 text-silver-300" />
                      <div className="min-w-0">
                        <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-silver-500">Instagram</p>
                        <p className="truncate text-[10px] font-medium text-silver-200">{CONTACT.instagramHandle}</p>
                      </div>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-silver-500" />
                    </a>
                    <a
                      href={CONTACT.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.035] p-3.5 transition hover:border-white/20 hover:bg-white/[0.06]"
                    >
                      <TikTokIcon className="h-4 w-4 text-silver-300" />
                      <div className="min-w-0">
                        <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-silver-500">TikTok</p>
                        <p className="truncate text-[10px] font-medium text-silver-200">{CONTACT.tiktokHandle}</p>
                      </div>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-silver-500" />
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="mt-4 inline-flex items-center gap-2 text-[10.5px] font-medium text-silver-400 transition hover:text-ice-300"
                >
                  <Sparkles className="h-3 w-3 text-ice-400" />
                  ¿Prefieres empezar con el asistente de IA?
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[22px] border border-white/[0.1] bg-[linear-gradient(160deg,rgba(13,29,49,0.9),rgba(5,11,20,0.94))] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-ice-300">Brief express</p>
                      <h3 className="mt-1.5 font-display text-[21px] font-medium tracking-tight text-silver-100">
                        Cuéntanos en 30 segundos.
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03]">
                      <Sparkles className="h-4 w-4 text-ice-300" />
                    </span>
                  </div>

                  {sentLink ? (
                    <div className="mt-6 rounded-xl border border-mint-400/20 bg-mint-400/[0.05] p-5 text-center">
                      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-mint-400/15">
                        <Check className="h-5 w-5 text-mint-400" />
                      </span>
                      <h4 className="mt-3 font-display text-[17px] font-medium text-silver-100">Tu resumen está listo</h4>
                      <p className="mx-auto mt-1.5 max-w-[280px] text-[10.5px] leading-relaxed text-silver-400">
                        Abrimos WhatsApp con tu mensaje preparado. Si la ventana no apareció, usa el botón de abajo.
                      </p>
                      <a href={sentLink} target="_blank" rel="noreferrer noopener" className="btn btn-whatsapp btn-sm mt-4">
                        <WhatsAppIcon className="h-4 w-4" /> Abrir WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSentLink("");
                          setForm({ name: "", contact: "", service: "", brief: "" });
                        }}
                        className="mt-3 block w-full text-[9.5px] text-silver-500 underline-offset-2 hover:text-silver-300 hover:underline"
                      >
                        Enviar otro resumen
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1.5 block text-[9.5px] font-medium text-silver-400">Tu nombre</span>
                          <input
                            className="field"
                            placeholder="Ej. María Pérez"
                            value={form.name}
                            onChange={(event) => handleChange("name", event.target.value)}
                            autoComplete="name"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-[9.5px] font-medium text-silver-400">Email o teléfono</span>
                          <input
                            className="field"
                            placeholder="Ej. +58 412 000 0000"
                            value={form.contact}
                            onChange={(event) => handleChange("contact", event.target.value)}
                            autoComplete="email"
                          />
                        </label>
                      </div>
                      <label className="block">
                        <span className="mb-1.5 block text-[9.5px] font-medium text-silver-400">¿Qué necesitas?</span>
                        <select
                          className="field"
                          value={form.service}
                          onChange={(event) => handleChange("service", event.target.value)}
                        >
                          <option value="">Selecciona una solución</option>
                          {SERVICES.map((service) => (
                            <option key={service.id} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                          <option value="Un diagnóstico general 360°">Aún no lo sé · quiero orientación</option>
                        </select>
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-[9.5px] font-medium text-silver-400">Tu objetivo</span>
                        <textarea
                          className="field"
                          rows={3}
                          placeholder="Ej. Necesito una web para vender mi servicio y un asistente que responda por mí."
                          value={form.brief}
                          onChange={(event) => handleChange("brief", event.target.value)}
                        />
                      </label>

                      {error && (
                        <p className="rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-3 py-2 text-[10px] leading-relaxed text-amber-200">
                          {error}
                        </p>
                      )}

                      <button type="submit" className="btn btn-primary w-full">
                        <WhatsAppIcon className="h-4 w-4" />
                        Preparar mi resumen en WhatsApp
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <p className="flex items-center justify-center gap-1.5 text-center font-mono text-[7px] uppercase tracking-[0.1em] text-silver-600">
                        <LockKeyhole className="h-2.5 w-2.5" /> Tus datos solo se usan para responderte
                      </p>
                    </form>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-center gap-4">
                  <span className="flex items-center gap-1.5 text-[9px] text-silver-500">
                    <Clock3 className="h-3 w-3" /> Respuesta &lt; 24 h
                  </span>
                  <span className="h-3 w-px bg-white/10" />
                  <span className="flex items-center gap-1.5 text-[9px] text-silver-500">
                    <BadgeCheck className="h-3 w-3" /> Sin compromiso
                  </span>
                  <span className="h-3 w-px bg-white/10" />
                  <span className="flex items-center gap-1.5 text-[9px] text-silver-500">
                    <LockKeyhole className="h-3 w-3" /> 100% confidencial
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function MiniCTA() {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-4 sm:px-8">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row">
        <p className="max-w-[480px] text-center text-[11px] leading-relaxed text-silver-500 sm:text-left">
          <span className="font-medium text-silver-300">EBMG 360 Digital</span> · Estrategia, tecnología y
          creatividad para convertir ideas en activos digitales.
        </p>
        <a href="#contacto" className="btn btn-secondary btn-sm">
          Empezar ahora <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
