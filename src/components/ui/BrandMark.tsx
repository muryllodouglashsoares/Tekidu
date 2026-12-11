/**
 * Logo oficial do Tekidu: a casinha branca sobre fundo azul.
 *
 * É a MESMA arte de `public/favicon.svg` e dos ícones PWA em
 * `public/icons/` (tile azul `#3B5FCF` com cantos a 25% + o glifo
 * "escola" em traço branco, ocupando 62,5% do tile). Qualquer ponto de
 * identidade institucional (navbar, rodapé, login, sidebar, PDF) deve
 * usar este componente — nunca um ícone genérico nem outro símbolo.
 *
 * O azul é FIXO (não acompanha o tema): o tile é a marca, e o
 * branco sobre `#3B5FCF` mantém contraste (≈5,9:1) em Light e Dark.
 * Ícones funcionais da aplicação (calendário, usuários etc.) continuam
 * sendo ícones comuns — este componente é só para a marca.
 */
export const BRAND_BLUE = "#3B5FCF";

export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="512" height="512" rx="128" fill={BRAND_BLUE} />
      <g
        transform="translate(96 96) scale(13.3333)"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 22v-4a2 2 0 1 0-4 0v4" />
        <path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" />
        <path d="M18 5v17" />
        <path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6" />
        <path d="M6 5v17" />
        <circle cx="12" cy="9" r="2" />
      </g>
    </svg>
  );
}

/**
 * Marca + nome. `markClassName` controla o tamanho do tile;
 * `wordmarkClassName` o do texto (Literata, a mesma tipografia de
 * títulos da Landing e do Login).
 */
export function BrandLockup({
  markClassName = "h-9 w-9",
  wordmarkClassName = "text-2xl",
  className = "",
}: {
  markClassName?: string;
  wordmarkClassName?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <BrandMark className={`shrink-0 ${markClassName}`} />
      <span className={`font-heading font-semibold tracking-tight text-ink900 ${wordmarkClassName}`}>Tekidu</span>
    </span>
  );
}
