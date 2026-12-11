import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { BrandLockup } from "@/components/ui/BrandMark";
import { CONTAINER, CtaLink } from "./LandingPrimitives";

const NAV_LINKS = [
  { href: "#plataforma", label: "Plataforma" },
  { href: "#evolucao", label: "Evolução" },
  { href: "#perfis", label: "Perfis" },
  { href: "#seguranca", label: "Segurança" },
];

/**
 * Barra de navegação: faixa de largura total com uma linha fina embaixo
 * (não é mais uma "pílula" flutuante). Em mobile os links ficam num
 * painel de largura total, com alvos de toque grandes.
 */
export function LandingNavbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const themeLabel = isDark ? "Ativar modo claro" : "Ativar modo escuro";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className={`${CONTAINER} flex h-16 items-center justify-between gap-6 lg:h-[72px]`}>
        <Link to="/" aria-label="Tekidu — início" className="rounded-md">
          <BrandLockup markClassName="h-8 w-8" wordmarkClassName="text-xl" className="gap-2.5" />
        </Link>

        <nav aria-label="Seções da página" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.9375rem] font-medium text-ink-600 transition-colors hover:text-ink900">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink900"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <CtaLink to="/login" className="hidden !h-11 !px-5 !text-[0.9375rem] sm:inline-flex">
            Entrar
          </CtaLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="landing-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-ink900 transition-colors hover:bg-ink-100 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="landing-menu" className="border-t border-line bg-paper lg:hidden">
          <nav aria-label="Seções da página" className={`${CONTAINER} pb-6 pt-2`}>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center font-heading text-2xl font-semibold tracking-tight text-ink900"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <CtaLink to="/login" className="mt-6 w-full">
              Entrar
            </CtaLink>
          </nav>
        </div>
      )}
    </header>
  );
}
