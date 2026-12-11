import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/**
 * Peças compartilhadas da Landing. Poucas e simples de propósito: a
 * página se organiza por tipografia e linhas finas (hairlines), não por
 * componentes decorativos.
 */

/** Largura e respiro laterais padrão de todas as seções (grade de 1200px). */
export const CONTAINER = "mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10";

/** Espaçamento vertical padrão entre seções. */
export const SECTION_Y = "py-16 sm:py-20 lg:py-28";

/** Título de seção (Literata). Um único estilo para todas as seções. */
export function SectionTitle({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={`font-heading text-[2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${className}`}
    >
      {children}
    </h2>
  );
}

/** Parágrafo de apoio das seções. */
export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-base leading-relaxed text-ink-600 sm:text-lg sm:leading-relaxed ${className}`}>{children}</p>;
}

/**
 * Marca de dado ilustrativo. Todo número ou nome mostrado na Landing é
 * exemplo — nunca dado real de aluno ou escola — e deve vir com esta
 * identificação ao lado.
 */
export function ExampleTag() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-[4px] border border-line px-1.5 py-0.5 text-xs font-medium leading-none text-ink-600">
      Exemplo
    </span>
  );
}

export const EXAMPLE_NOTE = "Dados de exemplo, apenas para ilustração. Não representam alunos reais.";

type BarTone = "success" | "attention";

/**
 * Barra de média (0–10). O preenchimento anima uma única vez via
 * `.tk-bar` (ver src/index.css) quando `play` vira true. O `value` é
 * sempre mostrado também em texto ao lado — a barra é só reforço visual.
 */
export function Bar({
  value,
  max = 10,
  play,
  delay = 0,
  tone = "success",
  className = "",
}: {
  value: number;
  max?: number;
  play: boolean;
  delay?: number;
  tone?: BarTone;
  className?: string;
}) {
  const fill = tone === "attention" ? "bg-honors-400" : "bg-success-500";
  return (
    <div className={`h-2 w-full overflow-hidden rounded-[3px] bg-ink-100 ${className}`} aria-hidden="true">
      <div
        className={`tk-bar h-full rounded-[3px] ${fill}`}
        data-play={play ? "true" : "false"}
        style={{ width: `${(value / max) * 100}%`, ["--tk-bar-delay" as string]: `${delay}ms` }}
      />
    </div>
  );
}

const CTA_BASE =
  "inline-flex h-12 items-center justify-center rounded-lg px-6 text-base font-semibold " +
  "bg-ink-700 text-white transition-colors duration-200 hover:bg-ink-800 active:bg-ink-900 " +
  // Em Dark Mode o azul fica claro: texto escuro mantém contraste AA.
  "dark:text-paper";

/** CTA primário (azul). Verde fica reservado a dados de evolução. */
export function CtaLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`${CTA_BASE} ${className}`}>
      {children}
    </Link>
  );
}

/** Link secundário sublinhado. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`text-base font-medium text-ink900 underline decoration-ink-300 decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink-700 ${className}`}
    >
      {children}
    </a>
  );
}
