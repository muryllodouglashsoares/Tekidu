import { Link } from "react-router-dom";
import { BrandLockup } from "@/components/ui/BrandMark";
import { CONTAINER } from "./LandingPrimitives";

const PLATAFORMA_LINKS = [
  { href: "#plataforma", label: "Como funciona" },
  { href: "#evolucao", label: "Evolução" },
  { href: "#perfis", label: "Perfis" },
  { href: "#seguranca", label: "Segurança" },
];

const ACESSO_LINKS = [
  { to: "/login", label: "Entrar" },
  { to: "/primeiro-acesso", label: "Primeiro acesso" },
  { to: "/esqueci-a-senha", label: "Recuperar senha" },
];

const linkCls = "inline-flex min-h-9 items-center text-[0.9375rem] text-ink-600 transition-colors hover:text-ink900 hover:underline";

export function LandingFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className={`${CONTAINER} grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-16`}>
        <div className="sm:col-span-2 lg:col-span-6">
          <BrandLockup />
          <p className="mt-4 max-w-sm leading-relaxed text-ink-600">
            Plataforma de gestão escolar e acompanhamento do desenvolvimento acadêmico.
          </p>
        </div>

        <nav aria-label="Plataforma" className="lg:col-span-3">
          <p className="mb-2 text-sm font-semibold text-ink900">Plataforma</p>
          <ul>
            {PLATAFORMA_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Acesso" className="lg:col-span-3">
          <p className="mb-2 text-sm font-semibold text-ink900">Acesso</p>
          <ul>
            {ACESSO_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <p className={`${CONTAINER} py-5 text-sm text-ink-600`}>© {new Date().getFullYear()} Tekidu · Gestão Acadêmica</p>
      </div>
    </footer>
  );
}
