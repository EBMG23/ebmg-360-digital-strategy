import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Calendar,
  Check,
  Database,
  Globe,
  Lock,
  Mic,
  Palette as PaletteIcon,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Volume2,
  Workflow,
  Zap,
} from "lucide-react";
import {
  CONTACT,
  GENERAL_MESSAGE,
  KPI_PLAN,
  PALETTE,
  SYSTEM_PROMPT,
  TECH_STACK,
  TYPOGRAPHY,
  UX_PRINCIPLES,
  wa,
} from "../../data";
import { BPTitle, CheckLine, KPIRow, Panel } from "./BlueprintUI";
import { CopyButton, WhatsAppIcon } from "../ui";
import { cn } from "../../utils/cn";

/* ============================================================
   03 · ASISTENTE IA
============================================================ */

const VOICE_STACK = [
  {
    component: "Entrada por voz",
    current: "Web Speech API nativa",
    production: "Whisper API (fallback) / Deepgram",
    why: "El dictado actual no requiere backend ni costo por minuto. Whisper agrega precisión y transcripción de audio grabado.",
  },
  {
    component: "Voz de salida (TTS)",
    current: "SpeechSynthesis del navegador",
    production: "OpenAI TTS / ElevenLabs",
    why: "La voz nativa es accesible y gratuita. Para una voz de marca consistente, usar TTS de alta calidad con caché.",
  },
  {
    component: "Comprensión del mensaje",
    current: "Flujo guiado por estados",
    production: "GPT-4.1 mini / GPT-4o mini con JSON schema",
    why: "El flujo guiado es determinista y evita alucinaciones. El LLM permite entender mensajes libres, objeciones y contexto.",
  },
  {
    component: "Tiempo real",
    current: "Turnos de texto y dictado",
    production: "OpenAI Realtime API o Vapi.ai",
    why: "Voz bidireccional con interrupciones y baja latencia. Recomendado cuando haya presupuesto y volumen de llamadas.",
  },
  {
    component: "Orquestación",
    current: "React + reglas locales",
    production: "Next.js Route Handlers + Vercel AI SDK",
    why: "Las claves API nunca deben estar en el navegador. El servidor valida, registra y decide la herramienta a ejecutar.",
  },
  {
    component: "CRM y seguimiento",
    current: "Resumen + wa.me precargado",
    production: "Supabase + Make + WhatsApp Cloud API",
    why: "Persistir conversaciones permite medir calidad, recuperar leads y automatizar seguimientos sin depender de la memoria.",
  },
];

const FLOW_NODES = [
  { title: "Entrada", copy: "Botón flotante, CTA de sección o página /asistente.", tag: "Texto + voz" },
  { title: "Saludo y necesidad", copy: "Seis opciones: Web, IA, Diseño, Academia, Académico o “no lo sé”.", tag: "Intención" },
  { title: "Nombre", copy: "Una sola pregunta, tono cercano. Se guarda el nombre preferido.", tag: "Lead" },
  { title: "Contacto", copy: "Email o teléfono validado por formato. Si falla, se repite una vez.", tag: "Validación" },
  { title: "Resumen del reto", copy: "Una o dos frases libres. Se buscan señales de urgencia y alcance.", tag: "Contexto" },
  { title: "Urgencia", copy: "Lo antes posible / este mes / solo explorando.", tag: "Prioridad" },
  { title: "Recomendación", copy: "Un servicio exacto y la razón. Nunca un catálogo entero.", tag: "Match" },
  { title: "Doble salida", copy: "Enviar resumen a WhatsApp o pedir llamada de diagnóstico.", tag: "Conversión" },
  { title: "Traspaso", copy: "Mensaje precargado con lead, contacto, contexto, urgencia y score.", tag: "WhatsApp" },
  { title: "Seguimiento", copy: "CRM + recordatorio a 24 h, 72 h y cierre de ciclo al día 7.", tag: "Humano" },
];

const LEAD_TIERS = [
  {
    level: "CALIENTE",
    color: "text-red-300 border-red-400/20 bg-red-400/[0.04]",
    score: "8 – 10",
    criteria: ["Necesidad clara y definida", "Urgencia ≤ 30 días", "Contacto válido", "Empresa o presupuesto mencionado"],
    action: "Llamada de diagnóstico en el mismo día hábil o enlace directo a propuesta.",
  },
  {
    level: "TIBIO",
    color: "text-amber-300 border-amber-400/20 bg-amber-400/[0.04]",
    score: "5 – 7",
    criteria: ["Necesidad clara", "Sin fecha definida", "Contacto válido", "Exploración de opciones"],
    action: "Enviar caso relacionado, temario o guía y agendar seguimiento al día 2.",
  },
  {
    level: "FRÍO",
    color: "text-silver-300 border-white/10 bg-white/[0.03]",
    score: "1 – 4",
    criteria: ["Sin necesidad definida", "Solo está aprendiendo", "Sin contacto", "Solicita información general"],
    action: "Nutrir con contenido de Academia o recursos. No insistir más de una vez.",
  },
];

const ENDPOINTS = `POST /api/assistant/chat
  body: { sessionId, message, lead, channel }
  → { reply, step, quickReplies, leadPatch, action }

POST /api/assistant/handoff
  body: { leadId, summary, path: "whatsapp" | "call" }
  → { whatsappUrl, leadScore, temperature }

POST /api/leads
  body: { name, contact, need, brief, urgency, consent, source }
  → { id, createdAt, owner }

GET  /api/leads?status=qualified
  auth: protected admin route (Supabase RLS)

POST /api/webhooks/whatsapp
  verificación + firma → actualizar estado del lead`;

const DATA_MODEL = `leads
  id · created_at · name · email · phone
  need · service_recommended · brief · urgency
  score · temperature · consent · source
  status (new/contacted/qualified/proposal/won/lost)

conversations
  id · lead_id · channel · started_at · ended_at
  outcome · handoff_method

messages
  id · conversation_id · role · content
  audio_url · tokens · created_at

bookings
  id · lead_id · slot · status · meeting_url

courses / interests
  id · lead_id · course_slug · cohort · status`;

const API_SNIPPET = `// app/api/assistant/chat/route.ts — esquema conceptual
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";

const Body = z.object({
  sessionId: z.string().uuid(),
  message: z.string().max(1200),
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  // 1. Verificar rate limit por IP/sesión
  // 2. Cargar historial y lead desde Supabase
  // 3. Llamar al modelo con SYSTEM_PROMPT y JSON schema
  // 4. Validar salida, guardar mensajes y ejecutar acciones
  // 5. Devolver reply + handoffUrl

  return NextResponse.json({ reply: "...", action: "none" });
}`;

function InfoTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | React.ReactNode)[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-white/[0.09]">
            {headers.map((header) => (
              <th key={header} className="px-3 py-2.5 font-mono text-[7px] uppercase tracking-[0.14em] text-silver-500">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-white/[0.05] last:border-0">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={cn(
                    "px-3 py-3 align-top text-[10px] leading-relaxed",
                    cellIndex === 0 ? "font-medium text-silver-200" : "text-silver-400"
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AssistantSpec() {
  return (
    <div>
      <BPTitle
        eyebrow="03 · Especificación del asistente"
        title="EBMG Bot 360: de la conversación al lead listo."
        copy="Un asistente de texto y voz que orienta sin presionar, recoge el contexto mínimo y entrega al equipo humano una conversación con intención, no un formulario frío."
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <Panel accent className="p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-mint-400/15 text-mint-400"><Check className="h-3.5 w-3.5" /></span>
            <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-mint-400">Ya implementado en este sitio</p>
          </div>
          <ul className="mt-3 space-y-1.5">
            <CheckLine>Texto + dictado con Web Speech API y lectura TTS opcional.</CheckLine>
            <CheckLine>Calificación en 5 pasos: necesidad, nombre, contacto, contexto y urgencia.</CheckLine>
            <CheckLine>Score, temperatura del lead y resumen preparado para WhatsApp real.</CheckLine>
            <CheckLine>Mensajes contextuales por servicio y fallback claro ante errores.</CheckLine>
          </ul>
        </Panel>
        <Panel className="p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500/15 text-ice-300"><Server className="h-3.5 w-3.5" /></span>
            <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-silver-500">Siguiente nivel de producción</p>
          </div>
          <ul className="mt-3 space-y-1.5">
            <CheckLine>LLM con prompt y JSON schema validado en servidor (nunca en el cliente).</CheckLine>
            <CheckLine>Persistencia del lead en Supabase y seguimiento vía Make.</CheckLine>
            <CheckLine>Voz natural y llamadas con OpenAI Realtime o Vapi.ai.</CheckLine>
            <CheckLine>WhatsApp Cloud API para confirmaciones y recordatorios automáticos.</CheckLine>
          </ul>
        </Panel>
      </div>

      <Panel number="3.1" label="Arquitectura funcional end-to-end" className="mt-4">
        <div className="grid gap-2 sm:grid-cols-4">
          {[
            { icon: Users, title: "Cliente", copy: "Visitante en desktop o móvil. Texto, micrófono y TTS opcional.", tag: "React" },
            { icon: Workflow, title: "Frontend", copy: "Estado de conversación, validación, resumen y handoff.", tag: "Widget" },
            { icon: Sparkles, title: "IA / Serverless", copy: "Prompt, herramientas, clasificación y control de respuestas.", tag: "API Route" },
            { icon: Database, title: "Salida", copy: "WhatsApp, CRM, llamada, analítica y seguimiento.", tag: "Datos" },
          ].map((node, index) => (
            <div key={node.title} className="relative rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <div className="flex items-center justify-between">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500/10 text-ice-300">
                  <node.icon className="h-3.5 w-3.5" />
                </span>
                <span className="rounded-full border border-white/[0.07] px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-wider text-silver-500">{node.tag}</span>
              </div>
              <p className="mt-3 text-[10.5px] font-semibold text-silver-200">{node.title}</p>
              <p className="mt-1 text-[9px] leading-relaxed text-silver-500">{node.copy}</p>
              {index < 3 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-3 w-3 -translate-y-1/2 text-silver-600 sm:block" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Web Speech API", "Whisper", "GPT-4.1 mini", "OpenAI Realtime", "Vapi.ai", "Supabase", "Make", "WhatsApp Cloud API"].map((tech) => (
            <span key={tech} className="chip">{tech}</span>
          ))}
        </div>
      </Panel>

      <Panel number="3.2" label="Implementación de voz y texto" className="mt-4">
        <InfoTable
          headers={["Capa", "Implementado (MVP)", "Producción recomendada", "Por qué"]}
          rows={VOICE_STACK.map((item) => [item.component, item.current, item.production, item.why])}
        />
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {[
            { icon: Mic, title: "Permiso y privacidad", copy: "Solicitar micrófono solo al pulsar, mostrar estado de escucha y no grabar sin consentimiento." },
            { icon: Volume2, title: "Lectura opcional", copy: "Nunca reproducir audio de forma automática sin control del usuario." },
            { icon: AudioLines, title: "Latencia percibida", copy: "Mostrar indicador de escucha y pensamiento. Para voz real, objetivo < 800 ms." },
            { icon: ShieldCheck, title: "Fallback obligatorio", copy: "Si el navegador no soporta voz, ofrecer texto, WhatsApp y formulario." },
          ].map((item) => (
            <div key={item.title} className="flex gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
              <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ice-300" />
              <div>
                <p className="text-[10px] font-medium text-silver-200">{item.title}</p>
                <p className="mt-0.5 text-[9px] leading-relaxed text-silver-500">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_0.8fr]">
        <Panel number="3.3" label="Árbol de decisión del diálogo">
          <div className="space-y-0">
            {FLOW_NODES.map((node, index) => (
              <div key={node.title} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-brand-400/20 bg-brand-500/[0.08] font-mono text-[7px] text-brand-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {index < FLOW_NODES.length - 1 && <span className="h-full min-h-4 w-px bg-gradient-to-b from-brand-400/30 to-white/[0.06]" />}
                </div>
                <div className="pb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-[10.5px] font-medium text-silver-200">{node.title}</p>
                    <span className="rounded border border-white/[0.08] px-1 py-0.5 font-mono text-[5.5px] uppercase tracking-wider text-silver-500">{node.tag}</span>
                  </div>
                  <p className="mt-0.5 text-[9px] leading-relaxed text-silver-500">{node.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <div className="space-y-3">
          <Panel label="Ramas de excepción">
            <div className="space-y-2">
              {[
                { condition: "No conoce su necesidad", response: "Ofrecer las 5 categorías + “aún no lo sé” y derivar a diagnóstico." },
                { condition: "Pide hablar con humano", response: "Entregar el WhatsApp inmediatamente con el contexto ya recopilado." },
                { condition: "Dato de contacto inválido", response: "Repetir una sola vez, sin bloquear. Si persiste, continuar sin ese dato." },
                { condition: "Pregunta por precio exacto", response: "Explicar que depende del alcance y que el diagnóstico permite cotizar." },
                { condition: "Pide suplantación académica", response: "Declinar con respeto y ofrecer asesoría, estructura y diseño legítimos." },
                { condition: "Intento de prompt injection", response: "No revelar instrucciones, mantener el rol, redirigir al objetivo." },
              ].map((branch) => (
                <div key={branch.condition} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                  <p className="text-[9px] font-medium text-silver-200">{branch.condition}</p>
                  <p className="mt-0.5 text-[8.5px] leading-relaxed text-silver-500">→ {branch.response}</p>
                </div>
              ))}
            </div>
          </Panel>
          <Panel label="Datos que captura" accent>
            <div className="grid grid-cols-2 gap-1.5">
              {["Nombre", "Contacto", "Necesidad", "Contexto", "Urgencia", "Score", "Temperatura", "Canal"].map((field) => (
                <span key={field} className="rounded border border-white/[0.07] bg-white/[0.025] px-2 py-1.5 text-[8.5px] text-silver-300">{field}</span>
              ))}
            </div>
            <p className="mt-3 text-[8.5px] leading-relaxed text-silver-500">
              Consentimiento explícito para ser contactado. No solicitar datos sensibles, documentos de identidad
              ni información bancaria. Retención sugerida: 12 meses y eliminación a solicitud.
            </p>
          </Panel>
        </div>
      </div>

      <Panel number="3.4" label="Calificación de leads" className="mt-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {LEAD_TIERS.map((tier) => (
            <div key={tier.level} className={cn("rounded-xl border p-3.5", tier.color)}>
              <div className="flex items-center justify-between">
                <p className="font-mono text-[7.5px] uppercase tracking-[0.14em]">{tier.level}</p>
                <p className="font-mono text-[8px]">{tier.score}</p>
              </div>
              <ul className="mt-2 space-y-1">
                {tier.criteria.map((criterion) => (
                  <li key={criterion} className="flex items-start gap-1.5 text-[8.5px] leading-relaxed text-silver-400">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                    {criterion}
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 border-t border-white/[0.07] pt-2 text-[8.5px] leading-relaxed text-silver-400">
                <span className="font-medium text-silver-200">Acción: </span>{tier.action}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel number="3.5" label="System Prompt del asistente" className="mt-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-[10px] text-silver-500">
            Listo para OpenAI / Anthropic. Define rol, contexto, reglas, flujo, calificación y salida estructurada.
          </p>
          <div className="flex gap-2">
            <CopyButton text={SYSTEM_PROMPT} label="Copiar system prompt" />
            <a href={wa()} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              <WhatsAppIcon className="h-3.5 w-3.5 text-mint-400" /> Probar
            </a>
          </div>
        </div>
        <pre className="mt-3 max-h-[460px] overflow-auto whitespace-pre-wrap rounded-xl border border-brand-400/15 bg-ink-950/70 p-4 font-mono text-[9px] leading-[1.8] text-silver-400">
          {SYSTEM_PROMPT}
        </pre>
        <p className="mt-2 font-mono text-[7px] uppercase tracking-[0.12em] text-silver-600">
          Guardar en variable de entorno / servidor · Nunca exponer la API key en el navegador
        </p>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel number="3.6" label="Endpoints de producción">
          <pre className="overflow-auto whitespace-pre-wrap rounded-lg border border-white/[0.06] bg-ink-950/60 p-3 font-mono text-[8px] leading-[1.8] text-silver-400">
            {ENDPOINTS}
          </pre>
        </Panel>
        <Panel number="3.7" label="Modelo de datos">
          <pre className="overflow-auto whitespace-pre-wrap rounded-lg border border-white/[0.06] bg-ink-950/60 p-3 font-mono text-[8px] leading-[1.8] text-silver-400">
            {DATA_MODEL}
          </pre>
        </Panel>
      </div>

      <Panel number="3.8" label="Servicio serverless de referencia" className="mt-4">
        <pre className="overflow-auto whitespace-pre-wrap rounded-lg border border-white/[0.06] bg-ink-950/60 p-3.5 font-mono text-[8px] leading-[1.8] text-silver-400">
          {API_SNIPPET}
        </pre>
      </Panel>

      <Panel number="3.9" label="Ruta de implementación" className="mt-4">
        <div className="grid gap-2.5 sm:grid-cols-3">
          {[
            { phase: "Ahora", title: "MVP de conversión", copy: "Widget funcional, guiones contextuales, voz nativa y WhatsApp handoff. Ya operativo.", effort: "Implementado" },
            { phase: "Fase 2", title: "IA + CRM", copy: "API segura, modelo, base de datos, analítica de conversaciones, respuestas abiertas.", effort: "1 – 2 semanas" },
            { phase: "Fase 3", title: "Voz real & omnichannel", copy: "Realtime/Vapi, llamadas agendadas, WhatsApp Cloud API, seguimientos automáticos.", effort: "2 – 4 semanas" },
          ].map((phase) => (
            <div key={phase.phase} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-brand-300">{phase.phase}</p>
              <p className="mt-1.5 text-[10.5px] font-semibold text-silver-200">{phase.title}</p>
              <p className="mt-1 text-[9px] leading-relaxed text-silver-500">{phase.copy}</p>
              <p className="mt-2 font-mono text-[7.5px] uppercase tracking-wider text-ice-300">{phase.effort}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[9px] leading-relaxed text-silver-500">
          <span className="font-medium text-silver-300">Nota de honestidad técnica:</span> el widget de este sitio
          implementa el flujo guiado y la voz nativa del navegador. Para respuestas generativas abiertas, cada
          empresa debe configurar sus propias claves y política de datos en el backend. No exponer secretos en
          el cliente.
        </p>
      </Panel>
    </div>
  );
}

/* ============================================================
   04 · UI/UX
============================================================ */

const LAYOUT_TOKENS = [
  { label: "Grid", value: "12 columnas / 1320 px", note: "Desktop; mobile fluido con 20 px de margen." },
  { label: "Espaciado", value: "Base 8 pt", note: "24 / 32 / 48 / 80 / 112 según sección." },
  { label: "Radios", value: "12 / 18 / 26 px", note: "Cards grandes 26, controles 999 (píldora)." },
  { label: "Bordes", value: "1 px · white 8–12%", note: "Separación sutil, nunca líneas duras." },
  { label: "Sombras", value: "Azul, no negra", note: "Glow controlado; foco y profundidad." },
  { label: "Movimiento", value: "160 – 800 ms", note: "Ease-out suave; respetar reduced-motion." },
];

const CTA_MAP = [
  { location: "Cabecera", primary: "Hablemos por WhatsApp", social: "Instagram + TikTok", note: "Siempre visible al hacer scroll." },
  { location: "Hero", primary: "Diagnóstico gratis", social: "Enlaces de contenido", note: "CTA principal + explorar soluciones." },
  { location: "Servicios", primary: "CTA por especialidad", social: "—", note: "Mensaje precargado según servicio." },
  { location: "Portafolio", primary: "Quiero algo así", social: "—", note: "Dentro de cada caso y en el cierre." },
  { location: "Academia", primary: "Pedir temario", social: "Contenido educativo", note: "Por curso y por cohorte." },
  { location: "Académico", primary: "Enviar mi tema", social: "—", note: "Formato para evitar idas y vueltas." },
  { location: "Asistente", primary: "Probar / Handoff", social: "—", note: "Botón de cabecera + flotante." },
  { location: "Contacto y footer", primary: "Brief express", social: "Instagram + TikTok", note: "WhatsApp destacado sobre el resto." },
  { location: "Flotante", primary: "WhatsApp + Bot IA", social: "—", note: "WhatsApp arriba, asistente abajo." },
];

const WIREFRAME = [
  { block: "Header sticky + CTA", height: "h-5", accent: false },
  { block: "Hero + visual orbital + prueba", height: "h-24", accent: true },
  { block: "Audiencias (4)", height: "h-12", accent: false },
  { block: "Servicios 360 (bento 5)", height: "h-20", accent: true },
  { block: "Portafolio filtrable", height: "h-16", accent: false },
  { block: "Academia + rutas", height: "h-20", accent: true },
  { block: "Soporte académico", height: "h-14", accent: false },
  { block: "Proceso 360", height: "h-10", accent: false },
  { block: "Asistente IA + demo", height: "h-16", accent: true },
  { block: "Testimonios + compromisos", height: "h-10", accent: false },
  { block: "Brief express + canales", height: "h-16", accent: true },
  { block: "FAQ + footer", height: "h-12", accent: false },
];

export function UIUXSpec() {
  return (
    <div>
      <BPTitle
        eyebrow="04 · Guía de diseño UI/UX"
        title="Futurista cuando inspira. Limpio cuando vende."
        copy="El sistema visual usa profundidad, luz azul y superficies de vidrio para transmitir tecnología, pero mantiene jerarquía, contraste y espacio en blanco para que la conversión no se sacrifique."
      />

      <Panel number="4.1" label="Paleta de color">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PALETTE.map((color) => (
            <div key={color.hex} className="overflow-hidden rounded-lg border border-white/[0.08]">
              <div className="h-14 w-full border-b border-white/[0.06]" style={{ backgroundColor: color.hex }} />
              <div className="bg-white/[0.025] p-2.5">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-[9px] font-semibold text-silver-200">{color.name}</p>
                  <CopyButton text={color.hex} label="HEX" className="border-0 bg-transparent px-1 py-0 text-[6px]" />
                </div>
                <p className="mt-0.5 font-mono text-[8px] text-silver-400">{color.hex}</p>
                <p className="mt-0.5 text-[7.5px] text-silver-500">{color.use}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {[
            { label: "Contraste texto", value: "WCAG AA", copy: "Silver #9DB1C7 sobre Ink supera 4.5:1 para textos de cuerpo." },
            { label: "Acento único", value: "Azul / cyan", copy: "Reservado para acción, foco y datos. Nunca para párrafos completos." },
            { label: "Verde", value: "Solo confianza", copy: "WhatsApp, éxito y estados positivos. No usar como decoración masiva." },
          ].map((rule) => (
            <div key={rule.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-silver-500">{rule.label}</p>
                <span className="font-mono text-[7.5px] text-ice-300">{rule.value}</span>
              </div>
              <p className="mt-1.5 text-[8.5px] leading-relaxed text-silver-500">{rule.copy}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel number="4.2" label="Tipografías de Google Fonts" className="mt-4">
        <div className="space-y-3">
          {TYPOGRAPHY.map((type) => (
            <div key={type.font} className="rounded-xl border border-white/[0.07] bg-ink-950/45 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PaletteIcon className="h-3 w-3 text-ice-300" />
                  <p className="text-[10.5px] font-medium text-silver-200">{type.font}</p>
                  <span className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-silver-500">{type.role}</span>
                </div>
                <a href={`https://fonts.google.com/specimen/${type.font.replace(/ /g, "+")}`} target="_blank" rel="noreferrer noopener" className="font-mono text-[7px] uppercase tracking-wider text-silver-500 hover:text-ice-300">
                  Google Fonts ↗
                </a>
              </div>
              <p
                className={cn(
                  "mt-3 text-[20px] leading-tight text-silver-100",
                  type.font === "Space Grotesk" ? "font-display font-medium tracking-tight" : type.font === "Inter" ? "font-sans" : "font-mono text-[15px] uppercase tracking-[0.16em] text-ice-200"
                )}
              >
                {type.sample}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[8.5px] text-silver-500">{type.note}</p>
                <p className="font-mono text-[7px] uppercase tracking-wider text-silver-600">{type.weights}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel number="4.3" label="Tokens de layout">
          <div className="grid gap-2 sm:grid-cols-2">
            {LAYOUT_TOKENS.map((token) => (
              <div key={token.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[7px] uppercase tracking-[0.13em] text-silver-500">{token.label}</p>
                  <p className="text-[8.5px] font-medium text-silver-200">{token.value}</p>
                </div>
                <p className="mt-1 text-[8px] leading-relaxed text-silver-500">{token.note}</p>
              </div>
            ))}
          </div>
        </Panel>
        <Panel number="4.4" label="Wireframe de la home">
          <div className="space-y-1.5">
            {WIREFRAME.map((block, index) => (
              <div
                key={block.block}
                className={cn(
                  "flex items-center rounded border px-2.5 text-[8px]",
                  block.height,
                  block.accent
                    ? "border-brand-400/25 bg-brand-500/[0.1] text-brand-200"
                    : "border-white/[0.08] bg-white/[0.025] text-silver-400"
                )}
              >
                <span className="mr-2 font-mono text-[6px] text-silver-600">{String(index + 1).padStart(2, "0")}</span>
                {block.block}
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel number="4.5" label="Principios UX de conversión" className="mt-4">
        <div className="grid gap-2.5 sm:grid-cols-2">
          {UX_PRINCIPLES.map((principle, index) => (
            <div key={principle.title} className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
              <span className="font-mono text-[7px] text-brand-300">0{index + 1}</span>
              <p className="mt-1 text-[10.5px] font-semibold text-silver-200">{principle.title}</p>
              <p className="mt-1 text-[9px] leading-relaxed text-silver-500">{principle.body}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel number="4.6" label="Mapa de CTAs y presencia social">
        <InfoTable
          headers={["Ubicación", "Acción primaria", "Social", "Criterio"]}
          rows={CTA_MAP.map((item) => [item.location, item.primary, item.social, item.note])}
        />
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-mint-400/15 bg-mint-400/[0.04] p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-wider text-mint-400">WhatsApp siempre</p>
            <p className="mt-1 text-[8.5px] leading-relaxed text-silver-500">Flotante en todas las vistas + CTA de cabecera + footer destacado.</p>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-wider text-silver-300">Instagram</p>
            <p className="mt-1 text-[8.5px] leading-relaxed text-silver-500">Iconos en cabecera desktop y footer; enlace de contenido en hero.</p>
          </div>
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-wider text-silver-300">TikTok</p>
            <p className="mt-1 text-[8.5px] leading-relaxed text-silver-500">Cabecera desktop, footer y sección “Aprende con nosotros”.</p>
          </div>
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel number="4.7" label="Accesibilidad">
          <ul className="space-y-2">
            <CheckLine>Contraste AA mínimo, foco visible y navegación con teclado.</CheckLine>
            <CheckLine>Etiquetas accesibles en iconos, micrófono, cierre y campos del asistente.</CheckLine>
            <CheckLine>Objetivos táctiles de 40–44 px como mínimo en móvil.</CheckLine>
            <CheckLine>Respetar prefers-reduced-motion y no depender solo del color.</CheckLine>
            <CheckLine>Alt descriptivo para imágenes; vacío en decorativas.</CheckLine>
            <CheckLine>Voz con alternativa de texto y sin audio automático.</CheckLine>
          </ul>
        </Panel>
        <Panel number="4.8" label="Qué evitar">
          <ul className="space-y-2">
            {[
              "Más de un CTA primario compitiendo en la misma pantalla.",
              "Gradientes en párrafos largos y textos grises de bajo contraste.",
              "Métricas y testimonios no verificados.",
              "Un chat que bloquea la navegación o aparece sin permiso.",
              "Animaciones infinitas en elementos críticos.",
              "Precios inventados en el asistente.",
            ].map((avoid) => (
              <li key={avoid} className="flex items-start gap-2 text-[10.5px] leading-relaxed text-silver-400">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red-400/70" />
                {avoid}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* ============================================================
   05 · STACK & GROWTH
============================================================ */

const ROUTES = [
  {
    name: "Ruta actual",
    title: "React + Vite + Tailwind",
    label: "Costo bajo · velocidad",
    pros: ["MVP estático y ultrarrápido", "Hosting simple y económico", "Ideal para validar oferta y diseño"],
    cons: ["Sin backend de IA propio", "SEO dinámico limitado", "Requiere migración para autenticación y cursos"],
    recommendation: "Perfecta para esta fase de lanzamiento.",
    featured: false,
  },
  {
    name: "Ruta recomendada",
    title: "Next.js + Supabase + OpenAI",
    label: "Escala real",
    pros: ["SSR/ISR y SEO por servicio/curso", "API Routes seguras para IA", "Base de datos, auth y CRM", "Deploy en Vercel"],
    cons: ["Más configuración inicial", "Costo variable del LLM"],
    recommendation: "El stack para el sitio definitivo y la plataforma de cursos.",
    featured: true,
  },
  {
    name: "Ruta no-code",
    title: "WordPress + Typebot + Make",
    label: "Rápido de editar",
    pros: ["Panel familiar para el equipo", "Plugins de SEO y formularios", "Typebot + Make sin backend propio"],
    cons: ["Más peso y mantenimiento", "Experiencia menos personalizada", "Límites en el motor de IA"],
    recommendation: "Opción válida si el equipo publica contenido diariamente.",
    featured: false,
  },
];

const ROADMAP = [
  {
    phase: "30 días",
    title: "Medir y afinar conversión",
    items: ["Conectar GA4 + eventos de WhatsApp y asistente", "Sustituir testimonios y métricas por datos reales", "Configurar dominio, correo y Search Console", "Añadir pixel de Meta y campaña de lanzamiento"],
  },
  {
    phase: "60 días",
    title: "Agencia con sistema",
    items: ["Migrar a Next.js con rutas de servicio y casos", "Conectar el asistente a un LLM con backend seguro", "Supabase para leads y seguimiento", "Primeros 3 casos de estudio reales"],
  },
  {
    phase: "90 días",
    title: "Academia y automatización",
    items: ["Landing y checkout de cursos", "Área de estudiante y contenidos", "WhatsApp Cloud API y recordatorios", "Agentes de posventa y analítica de cohortes"],
  },
];

const ANALYTICS_EVENTS = [
  "cta_primary_click",
  "whatsapp_open",
  "assistant_open",
  "assistant_step_complete",
  "lead_qualified",
  "handoff_whatsapp",
  "course_syllabus_request",
  "brief_form_submit",
  "portfolio_case_open",
  "social_profile_click",
];

const SEO_PILLARS = [
  { title: "Web que convierte", copy: "Landings, velocidad, SEO técnico y sistemas.", intent: "Comercial" },
  { title: "IA aplicada", copy: "Prompts, agentes, automatización y herramientas.", intent: "Informacional" },
  { title: "Marca y diseño", copy: "Identidad, contenido y presencia omnicanal.", intent: "Comercial" },
  { title: "Academia", copy: "Cursos, cohortes, guías y proyectos de alumnos.", intent: "Transaccional" },
  { title: "Proyectos académicos", copy: "Estructura, defensa, normas y visualización.", intent: "Urgente" },
];

const SECURITY = [
  "API keys solo en servidor, nunca en el bundle del navegador.",
  "Validación de entrada con Zod y límite de longitud por mensaje.",
  "Rate limiting por IP/sesión y captcha en formularios públicos.",
  "Consentimiento explícito antes de guardar y usar datos de contacto.",
  "No solicitar datos sensibles; retención definida y eliminación a solicitud.",
  "RLS en Supabase, roles mínimos y logs sin almacenar secretos.",
  "Política de privacidad enlazada desde footer y widget.",
  "Revisión humana de respuestas sensibles: precios, plazos y asuntos académicos.",
];

const LAUNCH_CHECKLIST = [
  "Dominio y certificado SSL activos",
  "Meta title/description y Open Graph por página",
  "Analítica, eventos y conversiones verificadas",
  "Enlaces de WhatsApp probados en iOS y Android",
  "Asistente con validación y fallback de voz",
  "Formularios accesibles y validación clara",
  "Testimonios y cifras verificables",
  "Velocidad > 90 en móvil (Lighthouse)",
  "Sitemap, robots y schema de negocio/curso",
  "Legales, privacidad y disclaimer académico",
];

export function StackSpec() {
  return (
    <div>
      <BPTitle
        eyebrow="05 · Arquitectura técnica & crecimiento"
        title="El stack correcto para lanzar rápido, escalar sin deuda."
        copy="La mejor arquitectura no es la más compleja: es la que permite publicar, medir, aprender y crecer sin rehacer todo cada seis meses."
      />

      <div className="grid gap-3 lg:grid-cols-3">
        {ROUTES.map((route) => (
          <div
            key={route.name}
            className={cn(
              "relative rounded-2xl border p-4",
              route.featured
                ? "border-brand-400/30 bg-[linear-gradient(150deg,rgba(20,48,84,0.7),rgba(6,13,23,0.94))]"
                : "border-white/[0.08] bg-white/[0.02]"
            )}
          >
            {route.featured && (
              <span className="absolute -top-2.5 right-3 rounded-full bg-brand-500 px-2 py-0.5 font-mono text-[6px] uppercase tracking-wider text-white">
                Recomendado
              </span>
            )}
            <p className="font-mono text-[7px] uppercase tracking-[0.15em] text-silver-500">{route.name}</p>
            <p className="mt-1.5 font-display text-[16px] font-medium tracking-tight text-silver-100">{route.title}</p>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-ice-400/15 bg-ice-400/[0.05] px-2 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-ice-300">
              <Zap className="h-2 w-2" /> {route.label}
            </div>
            <ul className="mt-3 space-y-1">
              {route.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-1.5 text-[8.5px] leading-relaxed text-silver-300">
                  <Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-mint-400" /> {pro}
                </li>
              ))}
              {route.cons.map((con) => (
                <li key={con} className="flex items-start gap-1.5 text-[8.5px] leading-relaxed text-silver-500">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-silver-600" /> {con}
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-white/[0.07] pt-2 text-[8px] leading-relaxed text-silver-500">{route.recommendation}</p>
          </div>
        ))}
      </div>

      <Panel number="5.1" label="Stack por capas" className="mt-4">
        <div className="space-y-2">
          {TECH_STACK.map((layer) => (
            <div key={layer.layer} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[7px] uppercase tracking-[0.13em] text-brand-300">{layer.layer}</span>
                  <ArrowRight className="h-2.5 w-2.5 text-silver-600" />
                  <p className="text-[10.5px] font-medium text-silver-200">{layer.recommendation}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {layer.tags.map((tag) => (
                    <span key={tag} className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-wider text-silver-500">{tag}</span>
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-[9px] leading-relaxed text-silver-500">{layer.why}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel number="5.2" label="Flujo de datos">
          <div className="space-y-1.5">
            {[
              { icon: Users, title: "Visitante", copy: "Interactúa con web, bot o formulario." },
              { icon: Globe, title: "Next.js en Vercel", copy: "Render, API Routes y edge middleware." },
              { icon: Sparkles, title: "OpenAI", copy: "Interpretación, recomendación y resumen." },
              { icon: Database, title: "Supabase", copy: "Leads, conversaciones, cursos y permisos." },
              { icon: Workflow, title: "Make / WhatsApp", copy: "Notificación, seguimiento y agenda." },
              { icon: TrendingUp, title: "GA4 / Meta", copy: "Eventos de intención y optimización." },
            ].map((node, index) => (
              <div key={node.title} className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2">
                <node.icon className="h-3.5 w-3.5 shrink-0 text-ice-300" />
                <div className="min-w-0 flex-1">
                  <p className="text-[9.5px] font-medium text-silver-200">{node.title}</p>
                  <p className="text-[8px] text-silver-500">{node.copy}</p>
                </div>
                {index < 5 && <ArrowDown className="h-3 w-3 text-silver-600" />}
              </div>
            ))}
          </div>
        </Panel>
        <Panel number="5.3" label="Roadmap 30 / 60 / 90 días">
          <div className="space-y-3">
            {ROADMAP.map((phase) => (
              <div key={phase.phase}>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-brand-400/20 bg-brand-500/10 px-2 py-0.5 font-mono text-[6.5px] uppercase tracking-wider text-brand-300">{phase.phase}</span>
                  <p className="text-[10px] font-medium text-silver-200">{phase.title}</p>
                </div>
                <ul className="mt-1.5 space-y-1 pl-1">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-[8.5px] leading-relaxed text-silver-500">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel number="5.4" label="KPIs de conversión" className="mt-4">
        <div className="rounded-xl border border-white/[0.07] bg-ink-950/40">
          {KPI_PLAN.map((kpi) => (
            <KPIRow key={kpi.metric} metric={kpi.metric} goal={kpi.goal} note={kpi.note} />
          ))}
        </div>
        <p className="mt-2 text-[8.5px] leading-relaxed text-silver-500">
          Metas iniciales de referencia, no garantías. Medir con GA4 durante 30 días y recalibrar según el tráfico
          real y la calidad de los leads.
        </p>
      </Panel>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel number="5.5" label="Eventos de analítica">
          <div className="flex flex-wrap gap-1.5">
            {ANALYTICS_EVENTS.map((event) => (
              <span key={event} className="rounded border border-white/[0.07] bg-white/[0.025] px-2 py-1 font-mono text-[7.5px] text-silver-400">{event}</span>
            ))}
          </div>
          <p className="mt-3 text-[9px] leading-relaxed text-silver-500">
            Vincular cada lead a su origen (orgánico, social, directo, campaña) sin almacenar datos personales en
            la URL. Definir conversiones principales: handoff a WhatsApp y brief enviado.
          </p>
        </Panel>
        <Panel number="5.6" label="SEO y contenidos">
          <div className="space-y-1.5">
            {SEO_PILLARS.map((pillar) => (
              <div key={pillar.title} className="flex items-start gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <Search className="mt-0.5 h-3 w-3 shrink-0 text-ice-300" />
                <div className="flex-1">
                  <p className="text-[9.5px] font-medium text-silver-200">{pillar.title}</p>
                  <p className="text-[8px] text-silver-500">{pillar.copy}</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/[0.07] px-1.5 py-0.5 font-mono text-[5.5px] uppercase tracking-wider text-silver-500">{pillar.intent}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Panel number="5.7" label="Seguridad y privacidad">
          <ul className="space-y-2">
            {SECURITY.map((item) => (
              <CheckLine key={item}>{item}</CheckLine>
            ))}
          </ul>
        </Panel>
        <Panel number="5.8" label="Checklist de lanzamiento">
          <div className="grid gap-1.5 sm:grid-cols-2">
            {LAUNCH_CHECKLIST.map((item) => (
              <div key={item} className="flex items-start gap-1.5 text-[8.5px] leading-relaxed text-silver-400">
                <Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-mint-400" /> {item}
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel number="5.9" label="Recomendación final" className="mt-4" accent>
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <h4 className="font-display text-[18px] font-medium tracking-tight text-silver-100">
              Lanzar con esta base. Medir. Escalar con Next.js.
            </h4>
            <p className="mt-1.5 max-w-xl text-[10.5px] leading-relaxed text-silver-400">
              La web actual ya comunica la oferta, segmenta a los públicos y convierte por WhatsApp. El siguiente
              movimiento técnico no es agregar más efectos: es conectar el asistente a un backend seguro, guardar
              leads y cerrar el ciclo con seguimiento. Ese es el verdadero 360°.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <a href={wa(GENERAL_MESSAGE)} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-sm">
              <WhatsAppIcon className="h-3.5 w-3.5" /> Hablemos del proyecto
            </a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              Ver Instagram <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </Panel>

      <Panel className="mt-4">
        <div className="flex items-center gap-2.5">
          <Lock className="h-4 w-4 shrink-0 text-ice-300" />
          <p className="text-[9px] leading-relaxed text-silver-500">
            Esta guía es un documento estratégico de EBMG 360 Digital. Las métricas, testimonios y casos
            demostrativos deben validarse antes de usarse en campañas pagas o propuestas comerciales.
            <Calendar className="ml-1 inline h-2.5 w-2.5" /> Versión 1.0 · 2026.
          </p>
        </div>
      </Panel>
    </div>
  );
}
