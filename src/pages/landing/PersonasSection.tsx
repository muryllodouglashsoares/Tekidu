import type { ReactNode } from "react";
import { CONTAINER, ExampleTag, Lead, SECTION_Y, SectionTitle } from "./LandingPrimitives";

/**
 * Três perfis, três linhas largas — sem abas e sem cor própria por
 * perfil. Cada linha mostra um exemplo (rotulado) do que aquele perfil vê.
 */
function Amostra({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="rounded-md border border-line bg-paper p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink900">{titulo}</p>
        <ExampleTag />
      </div>
      {children}
    </div>
  );
}

function Linha({ nome, valor, extra }: { nome: string; valor: string; extra?: string }) {
  return (
    <li className="flex items-baseline justify-between gap-3 border-t border-line py-2 text-[0.9375rem] first:border-t-0">
      <span className="text-ink900">{nome}</span>
      <span className="tabular text-ink-600">
        <span className="font-semibold text-ink900">{valor}</span>
        {extra && <span> · {extra}</span>}
      </span>
    </li>
  );
}

const PERFIS: { papel: string; titulo: string; texto: string; amostra: ReactNode }[] = [
  {
    papel: "Administrador",
    titulo: "Visão completa da instituição.",
    texto: "Acompanhe turmas, médias e frequência de toda a escola e identifique cedo onde agir.",
    amostra: (
      <Amostra titulo="Visão da escola">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
          {[
            ["Alunos matriculados", "248"],
            ["Média institucional", "7,9"],
            ["Frequência média", "91%"],
            ["Turmas ativas", "14"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-ink-600">{k}</dt>
              <dd className="font-heading text-2xl font-semibold tabular text-ink900">{v}</dd>
            </div>
          ))}
        </dl>
      </Amostra>
    ),
  },
  {
    papel: "Professor",
    titulo: "Contexto real de cada turma.",
    texto: "Veja o histórico e a evolução de cada aluno, não só as notas da sua disciplina.",
    amostra: (
      <Amostra titulo="Turma 3º Ano A">
        <ul>
          <Linha nome="João Silva" valor="8,4" extra="97%" />
          <Linha nome="Maria Costa" valor="7,1" extra="88%" />
          <Linha nome="Pedro Alves" valor="9,0" extra="99%" />
        </ul>
      </Amostra>
    ),
  },
  {
    papel: "Aluno",
    titulo: "Sua própria trajetória, visível.",
    texto: "Consulte notas, frequência e evolução por bimestre e saiba em que vale a pena melhorar.",
    amostra: (
      <Amostra titulo="Meu desempenho">
        <ul>
          <Linha nome="Matemática" valor="8,4" />
          <Linha nome="Português" valor="7,2" />
          <Linha nome="Física" valor="9,1" />
        </ul>
      </Amostra>
    ),
  },
];

export function PersonasSection() {
  return (
    <section
      id="perfis"
      aria-labelledby="perfis-titulo"
      className={`scroll-mt-20 border-y border-line bg-surface ${SECTION_Y}`}
    >
      <div className={CONTAINER}>
        <div className="max-w-3xl">
          <SectionTitle id="perfis-titulo">Uma experiência para cada perfil.</SectionTitle>
          <Lead className="mt-6">Cada pessoa entra e encontra o que importa para o seu papel na escola.</Lead>
        </div>

        <div className="mt-12 border-b border-line lg:mt-16">
          {PERFIS.map((p) => (
            <article key={p.papel} className="grid gap-5 border-t border-line py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-ink900 lg:col-span-3 lg:text-[1.75rem]">
                {p.papel}
              </h3>
              <div className="lg:col-span-5">
                <p className="text-lg font-semibold leading-snug text-ink900">{p.titulo}</p>
                <p className="mt-2 leading-relaxed text-ink-600">{p.texto}</p>
              </div>
              <div className="lg:col-span-4">{p.amostra}</div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-600">Os dados exibidos são exemplos e não representam pessoas reais.</p>
      </div>
    </section>
  );
}
