import type { ReactNode } from "react";
import { CONTAINER, Lead, SECTION_Y, SectionTitle } from "./LandingPrimitives";

const PONTOS = [
  { titulo: "Autenticação por perfil", texto: "Administrador, professor e aluno entram com credenciais próprias." },
  { titulo: "Auditoria de acessos", texto: "Ações relevantes ficam registradas para consulta." },
  { titulo: "Dados isolados por instituição", texto: "Cada escola enxerga apenas as próprias informações." },
  { titulo: "Permissões granulares", texto: "Cada perfil acessa só o que precisa para o seu trabalho." },
];

/** Camada do diagrama: caixa dentro de caixa, da identidade até o dado. */
function Camada({ nome, texto, children, className }: { nome: string; texto: string; children?: ReactNode; className: string }) {
  return (
    <div className={`rounded-[6px] border p-4 sm:p-5 ${className}`}>
      <p className="font-semibold leading-tight">{nome}</p>
      <p className="mt-0.5 text-sm opacity-80">{texto}</p>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

export function SecuritySection() {
  return (
    <section id="seguranca" aria-labelledby="seguranca-titulo" className={`scroll-mt-20 ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-6">
          <SectionTitle id="seguranca-titulo">Cada informação no lugar certo.</SectionTitle>
          <Lead className="mt-6">
            O sistema conta com controle de acesso rigoroso baseado em papéis. Cada perfil tem permissões específicas,
            para que os dados da instituição sejam geridos com segurança.
          </Lead>
          <dl className="mt-8 border-b border-line">
            {PONTOS.map((p) => (
              <div key={p.titulo} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-semibold text-ink900">{p.titulo}</dt>
                <dd className="text-ink-600">{p.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6" role="group" aria-label="Camadas de acesso: identidade, acesso, permissões e dados">
          <Camada nome="Identidade" texto="Quem está entrando" className="border-line bg-surface text-ink900">
            <Camada nome="Acesso" texto="O que o perfil pode abrir" className="border-line bg-paper text-ink900">
              <Camada nome="Permissões" texto="O que pode fazer em cada tela" className="border-line bg-surface text-ink900">
                <Camada
                  nome="Dados"
                  texto="Só o que pertence ao perfil e à instituição"
                  className="border-ink-700 bg-ink-700 text-white dark:text-paper"
                />
              </Camada>
            </Camada>
          </Camada>
        </div>
      </div>
    </section>
  );
}
