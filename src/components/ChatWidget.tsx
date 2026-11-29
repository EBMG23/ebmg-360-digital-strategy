import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  GraduationCap,
  HelpCircle,
  Mic,
  MicOff,
  Palette,
  RefreshCw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { cn } from "../utils/cn";
import { LogoMark } from "./Logo";
import { CopyButton, WhatsAppIcon } from "./ui";
import { wa } from "../data";

/* ------------------------------- TYPES ------------------------------- */

type NeedId = "web" | "ia" | "diseno" | "academia" | "academico" | "unsure";
type Step = "need" | "name" | "contact" | "brief" | "urgency" | "done";
type Role = "bot" | "user";

type ChatMessage = {
  id: number;
  role: Role;
  text: string;
};

type Lead = {
  need: NeedId | "";
  name: string;
  contact: string;
  brief: string;
  urgency: string;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
};

const NEED_OPTIONS: {
  id: NeedId;
  label: string;
  answer: string;
  icon: typeof Code2;
  recommendation: string;
  followup: string;
}[] = [
  {
    id: "web",
    label: "Web o sistema",
    answer: "Una web o un sistema",
    icon: Code2,
    recommendation: "Desarrollo Web & Sistemas, con una capa de IA si tu operación la necesita.",
    followup: "Ideal para ti: una web o sistema que no solo se vea bien, sino que capture y convierta.",
  },
  {
    id: "ia",
    label: "IA / automatización",
    answer: "Aplicar IA o automatizar",
    icon: Sparkles,
    recommendation: "IA aplicada & Automatización: asistente, contenido y flujos que ahorran tiempo real.",
    followup: "Vamos a automatizar lo repetitivo para que dediques tu energía a lo que sí requiere criterio.",
  },
  {
    id: "diseno",
    label: "Diseño / marca",
    answer: "Diseñar mi marca",
    icon: Palette,
    recommendation: "Identidad visual y presencia de marca 360°.",
    followup: "Tu marca necesita una primera impresión coherente en todos los puntos de contacto.",
  },
  {
    id: "academia",
    label: "Curso / academia",
    answer: "Aprender IA o programación",
    icon: GraduationCap,
    recommendation: "Una ruta de la Academia 360° enfocada en aplicación práctica.",
    followup: "La Academia está diseñada para que apliques lo aprendido desde la primera sesión.",
  },
  {
    id: "academico",
    label: "Proyecto académico",
    answer: "Preparar mi proyecto académico",
    icon: GraduationCap,
    recommendation: "Apoyo académico 360°: estructura, asesoría y presentación profesional.",
    followup: "Te acompañamos en la estructura y la defensa visual; la autoría y el criterio siempre son tuyos.",
  },
  {
    id: "unsure",
    label: "Aún no lo sé",
    answer: "Aún no estoy seguro",
    icon: HelpCircle,
    recommendation: "Un diagnóstico 360° gratuito para encontrar la solución correcta.",
    followup: "No necesitas llegar con la respuesta. En el diagnóstico encontramos la ruta juntos.",
  },
];

const URGENCY_OPTIONS = ["Lo antes posible", "Este mes", "Solo estoy explorando"];

const STEP_INDEX: Record<Step, number> = {
  need: 0,
  name: 1,
  contact: 2,
  brief: 3,
  urgency: 4,
  done: 5,
};

const INITIAL_MESSAGE =
  "¡Hola! 👋 Soy EBMG Bot 360, tu asesor virtual. Te ayudo a encontrar la solución correcta en menos de un minuto. ¿Qué quieres lograr hoy? Texto o voz, como prefieras.";

const NEED_BY_TEXT: { id: NeedId; keywords: string[] }[] = [
  { id: "web", keywords: ["web", "página", "pagina", "landing", "tienda", "sistema", "app", "ecommerce", "online"] },
  { id: "ia", keywords: ["ia", "inteligencia", "automat", "bot", "chat", "agente", "openai", "chatgpt", "flujo"] },
  { id: "diseno", keywords: ["diseño", "diseno", "logo", "marca", "identidad", "flyer", "redes", "contenido"] },
  { id: "academia", keywords: ["curso", "aprender", "clase", "formación", "formacion", "academia", "programar", "certificado"] },
  { id: "academico", keywords: ["tesis", "académico", "academico", "monografía", "monografia", "diapositiva", "slide", "universidad", "proyecto"] },
];

function getNeedFromText(text: string): NeedId | null {
  const normalized = text.toLowerCase();
  for (const option of NEED_BY_TEXT) {
    if (option.keywords.some((keyword) => normalized.includes(keyword))) return option.id;
  }
  return null;
}

function getNeed(id: NeedId) {
  return NEED_OPTIONS.find((need) => need.id === id) ?? NEED_OPTIONS[NEED_OPTIONS.length - 1];
}

function isValidContact(contact: string) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phonePattern = /^\+?[\d\s().-]{7,20}$/;
  return emailPattern.test(contact.trim()) || phonePattern.test(contact.trim());
}

function buildSummary(lead: Lead) {
  const need = lead.need ? getNeed(lead.need) : getNeed("unsure");
  return `Hola, EBMG 360 Digital 👋 Soy ${lead.name}. Vengo de EBMG Bot 360, el asistente del sitio web.\n\n• Necesidad: ${need.answer}\n• Servicio recomendado: ${need.recommendation}\n• Contexto: ${lead.brief}\n• Urgencia: ${lead.urgency || "Por definir"}\n• Contacto: ${lead.contact}\n\n¿Me orientan con los siguientes pasos?`;
}

/* ------------------------------- COMPONENT ------------------------------- */

export function ChatWidget({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [step, setStep] = useState<Step>("need");
  const [lead, setLead] = useState<Lead>({ need: "", name: "", contact: "", brief: "", urgency: "" });
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [speakReplies, setSpeakReplies] = useState(false);
  const [summary, setSummary] = useState("");
  const [score, setScore] = useState(0);
  const [temperature, setTemperature] = useState("");

  const idRef = useRef(2);
  const initialized = useRef(false);
  const timerRef = useRef<number | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalSpeechRef = useRef("");

  const speechSupported =
    typeof window !== "undefined" &&
    Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

  const speak = (text: string) => {
    if (!speakReplies || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.replace(/[•·]/g, ",").replace(/\n/g, " "));
    utterance.lang = "es-ES";
    utterance.rate = 1.02;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const pushMessage = (role: Role, text: string) => {
    setMessages((current) => [...current, { id: idRef.current++, role, text }]);
    if (role === "bot") speak(text);
  };

  const botReply = (text: string, nextStep: Step, delay = 600) => {
    setTyping(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [...current, { id: idRef.current++, role: "bot", text }]);
      setStep(nextStep);
      if (speakReplies && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text.replace(/\n/g, " "));
        utterance.lang = "es-ES";
        window.speechSynthesis.speak(utterance);
      }
      inputRef.current?.focus();
    }, delay);
  };

  useEffect(() => {
    if (!open) return;
    if (!initialized.current) {
      initialized.current = true;
      setMessages([{ id: 1, role: "bot", text: INITIAL_MESSAGE }]);
    }
    document.body.classList.add("no-scroll");
    inputRef.current?.focus();
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing, step, summary]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [onClose]);

  const reset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    recognitionRef.current?.stop();
    setMessages([{ id: 1, role: "bot", text: INITIAL_MESSAGE }]);
    setStep("need");
    setLead({ need: "", name: "", contact: "", brief: "", urgency: "" });
    setInput("");
    setTyping(false);
    setIsListening(false);
    setSummary("");
    setScore(0);
    setTemperature("");
    setSpeechError("");
    idRef.current = 2;
    inputRef.current?.focus();
  };

  const finalize = (currentLead: Lead, urgency: string) => {
    const need = getNeed((currentLead.need || "unsure") as NeedId);
    let computedScore = 4;
    if (currentLead.need && currentLead.need !== "unsure") computedScore += 2;
    if (isValidContact(currentLead.contact)) computedScore += 1;
    if (urgency === "Lo antes posible") computedScore += 2;
    if (urgency === "Este mes") computedScore += 1;
    if (/urgente|presupuesto|empresa|tesis|defensa|semana|lanzamiento/i.test(currentLead.brief)) computedScore += 1;
    const finalScore = Math.min(10, computedScore);
    const finalTemperature = finalScore >= 8 ? "caliente" : finalScore >= 6 ? "tibio" : "por calificar";
    const finalLead = { ...currentLead, urgency };
    const text = buildSummary(finalLead);
    setScore(finalScore);
    setTemperature(finalTemperature);
    setSummary(text);
    setLead(finalLead);
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [
        ...current,
        {
          id: idRef.current++,
          role: "bot",
          text: `Gracias, ${currentLead.name}. ${need.followup}\n\nTe recomiendo: ${need.recommendation}\n\nPreparé un resumen para que el equipo humano conozca tu caso y te responda con el siguiente paso. Toca “Abrir WhatsApp” para enviarlo.`,
        },
      ]);
      setStep("done");
    }, 750);
  };

  const handleNeed = (id: NeedId) => {
    const need = getNeed(id);
    setLead((current) => ({ ...current, need: id }));
    pushMessage("user", need.answer);
    botReply(
      `Excelente. ${need.followup}\n\nPara personalizar la recomendación, ¿cómo te llamas?`,
      "name"
    );
  };

  const submitValue = () => {
    const value = input.trim();
    if (!value || typing) return;

    if (step === "need") {
      const detected = getNeedFromText(value);
      setInput("");
      pushMessage("user", value);
      if (detected) {
        const need = getNeed(detected);
        setLead((current) => ({ ...current, need: detected }));
        botReply(`Perfecto, lo ubicamos en ${need.label.toLowerCase()}. ${need.followup}\n\n¿Cómo te llamas?`, "name");
      } else {
        botReply(
          "Entiendo. Para no recomendarte algo equivocado, ¿qué se acerca más: una web/sistema, aplicar IA, diseño de marca, un curso o un proyecto académico?",
          "need"
        );
      }
      return;
    }

    if (step === "name") {
      if (value.length < 2) {
        botReply("Necesito al menos tu nombre para saludarte como corresponde. ¿Cómo te llamas?", "name");
        return;
      }
      const firstName = value.split(" ")[0];
      setLead((current) => ({ ...current, name: value }));
      setInput("");
      pushMessage("user", value);
      botReply(
        `Un gusto, ${firstName}. ¿A qué correo o número de WhatsApp te escribimos si necesitamos ampliar algún detalle?`,
        "contact"
      );
      return;
    }

    if (step === "contact") {
      if (!isValidContact(value)) {
        botReply(
          "Ese dato no parece completo. Déjame un correo válido o un número con código de país (ej. +58 412 000 0000) para que el equipo pueda responderte.",
          "contact"
        );
        return;
      }
      setLead((current) => ({ ...current, contact: value }));
      setInput("");
      pushMessage("user", value);
      botReply(
        "Perfecto. Ahora, en una o dos frases: ¿qué necesitas lograr? Mientras más concreto, mejor será la recomendación.",
        "brief"
      );
      return;
    }

    if (step === "brief") {
      if (value.length < 8) {
        botReply("Cuéntame un poco más para orientarte bien: ¿qué quieres lograr y para qué tipo de proyecto o marca?", "brief");
        return;
      }
      const currentLead = { ...lead, brief: value };
      setLead(currentLead);
      setInput("");
      pushMessage("user", value);
      botReply("Gracias por el contexto. ¿Para cuándo te gustaría empezar?", "urgency");
      return;
    }

    if (step === "urgency") {
      const matched =
        URGENCY_OPTIONS.find((option) => option.toLowerCase().includes(value.toLowerCase())) ??
        (value.toLowerCase().includes("urgent") || value.toLowerCase().includes("ya")
          ? "Lo antes posible"
          : value.toLowerCase().includes("mes")
          ? "Este mes"
          : "Por definir");
      setInput("");
      pushMessage("user", matched);
      finalize(lead, matched);
      return;
    }

    pushMessage("user", value);
    setInput("");
    botReply(
      "Puedo ayudarte con una nueva consulta. Usa “Nuevo” para empezar otra vez o escríbenos por WhatsApp para continuar con una persona del equipo.",
      "done"
    );
  };

  const startListening = () => {
    if (!speechSupported) {
      setSpeechError("Tu navegador no soporta dictado por voz. Puedes escribir tu respuesta o continuar por WhatsApp.");
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    try {
      const RecognitionClass =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!recognitionRef.current) {
        const recognition: SpeechRecognitionLike = new RecognitionClass();
        recognition.lang = "es-ES";
        recognition.interimResults = true;
        recognition.continuous = false;
        recognition.onresult = (event: any) => {
          let interim = "";
          let final = finalSpeechRef.current;
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) final += transcript;
            else interim += transcript;
          }
          finalSpeechRef.current = final;
          setInput((final + interim).trim());
        };
        recognition.onerror = (event: any) => {
          const error = event?.error;
          setIsListening(false);
          if (error === "not-allowed" || error === "service-not-allowed") {
            setSpeechError("El micrófono necesita permiso. Actívalo en tu navegador e inténtalo de nuevo.");
          } else if (error !== "aborted" && error !== "no-speech") {
            setSpeechError("No pudimos escuchar con claridad. Intenta de nuevo o escribe tu respuesta.");
          }
        };
        recognition.onend = () => {
          setIsListening(false);
          finalSpeechRef.current = "";
        };
        recognitionRef.current = recognition;
      }
      finalSpeechRef.current = "";
      setSpeechError("");
      setInput("");
      setIsListening(true);
      recognitionRef.current.start();
    } catch {
      setIsListening(false);
      setSpeechError("El dictado no está disponible en este momento. Puedes escribir tu respuesta.");
    }
  };

  const progress = STEP_INDEX[step];
  const inputPlaceholder =
    step === "name"
      ? "Tu nombre"
      : step === "contact"
      ? "Tu WhatsApp o correo"
      : step === "brief"
      ? "¿Qué necesitas lograr?"
      : step === "urgency"
      ? "Ej. este mes o lo antes posible"
      : step === "done"
      ? "Escríbenos o inicia una nueva consulta"
      : "Elige una opción o escribe tu necesidad";

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-brand-300/40 bg-[linear-gradient(145deg,#3896ff,#1f6fff_50%,#0c55d6)] text-white shadow-[0_14px_44px_-10px_rgba(31,111,255,0.85)] transition hover:scale-[1.04] sm:right-6"
          aria-label="Abrir EBMG Bot 360, asistente virtual"
        >
          <span className="absolute inset-0 rounded-full bg-brand-500/40 animate-pulse-ring" aria-hidden="true" />
          <Sparkles className="relative h-[22px] w-[22px]" />
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-ink-950 bg-mint-400 font-mono text-[6px] font-bold text-ink-950">
            IA
          </span>
          <span className="pointer-events-none absolute right-full mr-3 hidden items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-ink-850 px-3 py-2 text-[11px] font-medium text-silver-200 opacity-0 shadow-xl transition group-hover:opacity-100 md:flex">
            <Mic className="h-3 w-3 text-ice-300" /> Habla con EBMG Bot 360
          </span>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-stretch justify-center sm:inset-auto sm:bottom-[88px] sm:right-6 sm:block"
          role="dialog"
          aria-modal="true"
          aria-label="Asistente virtual EBMG Bot 360"
        >
          <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm sm:hidden" onClick={onClose} aria-hidden="true" />
          <div className="relative flex h-full w-full flex-col overflow-hidden border-white/[0.12] bg-[linear-gradient(165deg,#0a1626_0%,#050b14_70%)] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.95)] sm:h-[min(660px,calc(100dvh-120px))] sm:w-[406px] sm:rounded-[24px] sm:border">
            {/* header */}
            <div className="relative overflow-hidden border-b border-white/[0.08] bg-white/[0.025] px-4 pb-3 pt-4">
              <div className="pointer-events-none absolute -right-10 -top-16 h-32 w-32 rounded-full bg-brand-500/20 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="relative">
                  <LogoMark className="h-9 w-9" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink-900 bg-mint-400" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[12.5px] font-semibold tracking-tight text-silver-100">
                    EBMG Bot 360
                    <span className="rounded border border-ice-400/20 bg-ice-400/10 px-1 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-ice-300">
                      IA
                    </span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.14em] text-mint-400">
                    <span className="h-1 w-1 rounded-full bg-mint-400" /> En línea · responde al instante
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSpeakReplies((current) => !current)}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border transition",
                    speakReplies
                      ? "border-ice-400/30 bg-ice-400/10 text-ice-300"
                      : "border-white/[0.08] bg-white/[0.03] text-silver-500 hover:text-silver-200"
                  )}
                  aria-label={speakReplies ? "Desactivar lectura en voz alta" : "Activar lectura en voz alta"}
                  title={speakReplies ? "Desactivar lectura en voz alta" : "Activar lectura en voz alta"}
                >
                  {speakReplies ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-silver-500 transition hover:text-silver-200"
                  aria-label="Reiniciar conversación"
                  title="Nueva conversación"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-silver-400 transition hover:bg-white/10 hover:text-white"
                  aria-label="Cerrar asistente"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-3 flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-[2px] flex-1 rounded-full transition-all duration-500",
                      index < progress ? "bg-gradient-to-r from-brand-500 to-ice-400" : "bg-white/[0.09]"
                    )}
                  />
                ))}
                <span className="ml-2 font-mono text-[6.5px] uppercase tracking-[0.14em] text-silver-500">
                  {step === "done" ? "Listo" : `${Math.min(progress + 1, 5)}/5`}
                </span>
              </div>
            </div>

            {/* messages */}
            <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message) => (
                <div key={message.id} className={cn("flex items-start gap-2", message.role === "user" && "justify-end")}>
                  {message.role === "bot" && (
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand-400/20 bg-brand-500/15">
                      <Sparkles className="h-3 w-3 text-ice-300" />
                    </span>
                  )}
                  <div
                    className={cn(
                      "max-w-[84%] whitespace-pre-line rounded-xl px-3 py-2.5 text-[10.5px] leading-relaxed",
                      message.role === "bot"
                        ? "rounded-tl-sm border border-white/[0.07] bg-white/[0.045] text-silver-300"
                        : "rounded-tr-sm bg-brand-500 text-white shadow-[0_8px_24px_-12px_rgba(31,111,255,0.8)]"
                    )}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {step === "need" && messages.length <= 1 && !typing && (
                <div className="flex flex-wrap gap-1.5 pl-8">
                  {NEED_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleNeed(option.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.035] px-2.5 py-1.5 text-[9px] font-medium text-silver-300 transition hover:border-ice-400/35 hover:bg-brand-500/10 hover:text-white"
                    >
                      <option.icon className="h-2.5 w-2.5 text-ice-300" />
                      {option.label}
                    </button>
                  ))}
                </div>
              )}

              {step === "urgency" && !typing && (
                <div className="flex flex-wrap gap-1.5 pl-8">
                  {URGENCY_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        pushMessage("user", option);
                        finalize(lead, option);
                      }}
                      className="rounded-full border border-white/[0.12] bg-white/[0.035] px-2.5 py-1.5 text-[9px] font-medium text-silver-300 transition hover:border-ice-400/35 hover:text-white"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {typing && (
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-brand-400/20 bg-brand-500/15">
                    <Sparkles className="h-3 w-3 text-ice-300" />
                  </span>
                  <div className="flex items-center gap-1 rounded-xl rounded-tl-sm border border-white/[0.07] bg-white/[0.045] px-3 py-3">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-1 w-1 animate-bounce rounded-full bg-ice-300/70"
                        style={{ animationDelay: `${dot * 120}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {step === "done" && summary && (
                <div className="ml-8 rounded-xl border border-mint-400/20 bg-mint-400/[0.045] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.13em] text-mint-400">
                      <Check className="h-2.5 w-2.5" /> Resumen listo
                    </p>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-silver-400">
                      {temperature} · {score}/10
                    </span>
                  </div>
                  <div className="mt-2 max-h-36 overflow-y-auto rounded-lg border border-white/[0.06] bg-ink-950/45 p-2.5">
                    <p className="whitespace-pre-line text-[9px] leading-relaxed text-silver-400">{summary}</p>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <a href={wa(summary)} target="_blank" rel="noreferrer noopener" className="btn btn-whatsapp btn-sm flex-1">
                      <WhatsAppIcon className="h-3.5 w-3.5" /> Abrir WhatsApp
                    </a>
                    <CopyButton text={summary} label="Copiar" />
                  </div>
                  <a
                    href={wa(summary.replace("¿Me orientan con los siguientes pasos?", "Prefiero agendar una llamada de diagnóstico. ¿Qué horarios tienen disponibles?"))}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] py-2 text-[9px] font-medium text-silver-300 transition hover:text-white"
                  >
                    Prefiero agendar una llamada <ArrowRight className="h-2.5 w-2.5" />
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-2 block w-full text-center font-mono text-[6.5px] uppercase tracking-[0.12em] text-silver-500 hover:text-silver-300"
                  >
                    Nueva consulta
                  </button>
                </div>
              )}
            </div>

            {/* composer */}
            <div className="border-t border-white/[0.07] bg-white/[0.02] px-3.5 pb-3 pt-3">
              {speechError && (
                <p className="mb-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-2.5 py-1.5 text-[8.5px] leading-relaxed text-amber-200">
                  {speechError}
                </p>
              )}
              {isListening && (
                <div className="mb-2 flex items-center gap-2 rounded-lg border border-ice-400/25 bg-ice-400/[0.06] px-2.5 py-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ice-400/15">
                    <Mic className="h-2.5 w-2.5 animate-pulse text-ice-300" />
                  </span>
                  <div className="flex flex-1 items-center gap-0.5">
                    {[8, 14, 10, 18, 12, 20, 9, 15, 7, 13, 18, 10].map((height, index) => (
                      <span
                        key={index}
                        className="w-[2px] animate-pulse rounded-full bg-ice-300/70"
                        style={{ height: `${height}px`, animationDelay: `${index * 70}ms` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[7px] uppercase tracking-wider text-ice-300">Escuchando…</span>
                </div>
              )}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  submitValue();
                }}
                className="flex items-center gap-1.5"
              >
                <button
                  type="button"
                  onClick={startListening}
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition",
                    isListening
                      ? "border-red-400/40 bg-red-400/15 text-red-300"
                      : speechSupported
                      ? "border-white/[0.1] bg-white/[0.04] text-silver-400 hover:border-ice-400/35 hover:text-ice-300"
                      : "border-white/[0.06] bg-white/[0.02] text-silver-600"
                  )}
                  aria-label={isListening ? "Detener dictado" : "Dictar por voz"}
                  title={speechSupported ? "Dictar por voz" : "Dictado no disponible en este navegador"}
                >
                  {speechSupported ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                </button>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder={inputPlaceholder}
                  className="h-9 min-w-0 flex-1 rounded-full border border-white/[0.1] bg-ink-950/55 px-3 text-[10px] text-silver-100 placeholder:text-silver-600 focus:border-ice-400/45 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
                  aria-label="Escribe tu respuesta"
                  disabled={typing}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Enviar respuesta"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
              <p className="mt-2 flex items-center justify-center gap-1 text-center font-mono text-[6.5px] uppercase tracking-[0.12em] text-silver-600">
                <Sparkles className="h-2.5 w-2.5" /> Asistente IA · La conversación continúa con un humano por WhatsApp
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
