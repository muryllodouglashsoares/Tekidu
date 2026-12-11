import { Bar, CONTAINER, CtaLink, ExampleTag, EXAMPLE_NOTE, TextLink } from "./LandingPrimitives";

/**
 * Hero: texto à esquerda e, à direita, uma folha de boletim de exemplo
 * feita com o vocabulário real do produto (Média geral, Frequência,
 * Situação, Suas disciplinas). É o único momento de movimento da
 * página: as barras se preenchem uma vez ao carregar.
 */

const DISCIPLINAS = [
  { nome: "Matemática", nota: 8.4 },
  { nome: "Português", nota: 7.2 },
  { nome: "Física", nota: 9.1 },
  { nome: "História", nota: 7.8 },
];

const fmt = (n: number) => n.toFixed(1).replace(".", ",");

function BoletimExemplo() {
  return (
    <figure className="m-0">
      <div className="rounded-md border border-line bg-surface">
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
          <div>
            <p className="font-heading text-xl font-semibold text-ink900">Boletim</p>
            <p className="mt-0.5 text-sm text-ink-600">3º Ano A · João Silva</p>
          </div>
          <ExampleTag />
        </div>

        <dl className="grid grid-cols-3 divide-x divide-line border-b border-line">
          <div className="px-5 py-4 sm:px-6">
            <dt className="text-sm text-ink-600">Média geral</dt>
            <dd className="mt-1 font-heading text-3xl font-semibold tabular text-ink900">8,2</dd>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <dt className="text-sm text-ink-600">Frequência</dt>
            <dd className="mt-1 font-heading text-3xl font-semibold tabular text-ink900">94%</dd>
          </div>
          <div className="px-4 py-4 sm:px-6">
            <dt className="text-sm text-ink-600">Situação</dt>
            <dd className="mt-3 flex items-center gap-2 text-base font-semibold text-ink900">
              <span className="h-2 w-2 rounded-full bg-success-500" aria-hidden="true" />
              Regular
            </dd>
          </div>
        </dl>

        <div className="px-5 py-5 sm:px-6">
          <p className="text-sm font-semibold text-ink900">Suas disciplinas</p>
          <ul className="mt-3">
            {DISCIPLINAS.map((d, i) => (
              <li
                key={d.nome}
                className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.25rem] items-center gap-x-3 border-t border-line py-3 first:border-t-0 sm:grid-cols-[6.5rem_minmax(0,1fr)_2.25rem_5rem] sm:gap-x-4"
              >
                <span className="truncate text-[0.9375rem] text-ink900">{d.nome}</span>
                <Bar value={d.nota} play delay={250 + i * 110} />
                <span className="text-right text-[0.9375rem] font-semibold tabular text-ink900">{fmt(d.nota)}</span>
                <span className="hidden text-right text-sm text-ink-600 sm:block">Aprovado</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-ink-600">{EXAMPLE_NOTE}</figcaption>
    </figure>
  );
}

export function HeroSection() {
  return (
    <section id="topo" aria-labelledby="hero-titulo" className="scroll-mt-20 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-24">
      <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-6">
          <h1
            id="hero-titulo"
            className="font-heading text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink900 sm:text-5xl lg:text-[4rem] lg:leading-[1.05]"
          >
            A trajetória de cada aluno, finalmente visível.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-600 sm:text-xl sm:leading-relaxed">
            O Tekidu transforma dados acadêmicos em uma visão clara da trajetória e do desenvolvimento de cada
            estudante, conectando escola, professores e alunos.
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-7">
            <CtaLink to="/login">Entrar na plataforma</CtaLink>
            <TextLink href="#plataforma" className="self-center">
              Ver como funciona
            </TextLink>
          </div>
          <p className="mt-8 max-w-[30rem] border-t border-line pt-4 text-sm leading-relaxed text-ink-600">
            <span className="font-semibold text-ink900">Primeiro acesso?</span> Use a matrícula (aluno) ou a chave de
            acesso (professor) e a senha temporária enviada por e-mail.
          </p>
        </div>

        <div className="lg:col-span-6 lg:pl-6 xl:pl-10">
          <BoletimExemplo />
        </div>
      </div>
    </section>
  );
}
