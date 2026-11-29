import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { CopyButton } from "../ui";

export function Panel({
  children,
  className,
  number,
  label,
  accent,
}: {
  children: ReactNode;
  className?: string;
  number?: string;
  label?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border p-5 sm:p-6",
        accent
          ? "border-brand-400/20 bg-[linear-gradient(150deg,rgba(18,39,66,0.75),rgba(6,13,23,0.92))]"
          : "border-white/[0.08] bg-white/[0.02]",
        className
      )}
    >
      {(number || label) && (
        <div className="mb-4 flex items-center gap-2">
          {number && (
            <span className="font-mono text-[8px] tracking-[0.14em] text-brand-300">{number}</span>
          )}
          {label && (
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-silver-500">{label}</span>
          )}
          <span className="h-px flex-1 bg-white/[0.07]" />
        </div>
      )}
      {children}
    </div>
  );
}

export function BPTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mb-8">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h3 mt-3 text-[28px] leading-tight sm:text-[34px]">{title}</h2>
      {copy && <p className="mt-3 max-w-2xl text-[12px] leading-relaxed text-silver-400">{copy}</p>}
    </div>
  );
}

export function TitleSmall({ children, kicker }: { children: ReactNode; kicker?: string }) {
  return (
    <div className="mb-4">
      {kicker && <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-silver-500">{kicker}</p>}
      <h3 className="mt-1 font-display text-[18px] font-medium tracking-tight text-silver-100">{children}</h3>
    </div>
  );
}

export function CopyRow({
  title,
  text,
  note,
}: {
  title: string;
  text: string;
  note?: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-ink-950/55 p-3.5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-silver-500">{title}</p>
          {note && <p className="mt-0.5 text-[9px] text-silver-600">{note}</p>}
        </div>
        <CopyButton text={text} label="Copiar" />
      </div>
      <p className="mt-2 whitespace-pre-line text-[11px] leading-relaxed text-silver-300">{text}</p>
    </div>
  );
}

export function CheckLine({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-[11px] leading-relaxed text-silver-300">
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
      {children}
    </li>
  );
}

export function KPIRow({
  metric,
  goal,
  note,
}: {
  metric: string;
  goal: string;
  note: string;
}) {
  return (
    <div className="grid grid-cols-12 items-center gap-3 border-b border-white/[0.06] px-3 py-3 last:border-0 sm:px-4">
      <p className="col-span-5 text-[11px] font-medium text-silver-200 sm:col-span-4">{metric}</p>
      <p className="col-span-3 font-mono text-[11px] font-medium text-ice-300 sm:col-span-2">{goal}</p>
      <p className="col-span-4 text-[10px] leading-relaxed text-silver-500 sm:col-span-6">{note}</p>
    </div>
  );
}
