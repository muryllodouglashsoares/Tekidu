import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { CONTAINER, CtaLink, SECTION_Y } from "./LandingPrimitives";

const ACESSOS = [
  { to: "/login", titulo: "Entrar", detalhe: "Com e-mail e senha" },
  { to: "/primeiro-acesso", titulo: "Primeiro acesso", detalhe: "Matrícula ou chave de acesso" },
  { to: "/esqueci-a-senha", titulo: "Esqueci minha senha", detalhe: "Receber link por e-mail" },
];

export function ClosingCtaSection() {
  return (
    <section
      id="acesso"
      aria-labelledby="acesso-titulo"
      className={`scroll-mt-20 border-t border-line bg-surface ${SECTION_Y}`}
    >
      <div className={`${CONTAINER} grid items-end gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-7">
          <h2
            id="acesso-titulo"
            className="font-heading text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-ink900 sm:text-5xl lg:text-[3.5rem]"
          >
            Pronto para ver a evolução de cada aluno?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg sm:leading-relaxed">
            Acesse a plataforma e descubra como uma gestão acadêmica moderna transforma o dia a dia da sua escola.
          </p>
          <CtaLink to="/login" className="mt-9 w-full sm:w-auto">
            Entrar na plataforma
          </CtaLink>
        </div>

        <ul className="border-b border-line lg:col-span-5">
          {ACESSOS.map((a) => (
            <li key={a.to} className="border-t border-line">
              <Link to={a.to} className="group flex min-h-[4.5rem] items-center justify-between gap-4 py-3.5">
                <span>
                  <span className="block font-semibold text-ink900 group-hover:underline group-hover:decoration-ink-300 group-hover:underline-offset-4">
                    {a.titulo}
                  </span>
                  <span className="block text-sm text-ink-600">{a.detalhe}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-ink-400 transition-colors group-hover:text-ink-700" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
