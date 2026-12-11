import { useScrollReveal } from "./useScrollReveal";
import { Bar, CONTAINER, ExampleTag, EXAMPLE_NOTE, Lead, SECTION_Y, SectionTitle } from "./LandingPrimitives";

/**
 * Tabela de evolução (exemplo) no vocabulário real do produto:
 * bimestre, média, frequência e situação. As barras crescem uma vez,
 * quando a tabela entra na viewport.
 */
type Marca = "attention" | "neutral" | "highlight";

const BIMESTRES: { nome: string; media: number; freq: number; situacao: string; marca: Marca }[] = [
  { nome: "1º bimestre", media: 6.2, freq: 87, situacao: "Atenção necessária", marca: "attention" },
  { nome: "2º bimestre", media: 7.1, freq: 90, situacao: "Melhora consistente", marca: "neutral" },
  { nome: "3º bimestre", media: 7.8, freq: 94, situacao: "Em progressão", marca: "neutral" },
  { nome: "4º bimestre", media: 8.4, freq: 97, situacao: "Destaque da turma", marca: "highlight" },
];

const DOT: Record<Marca, string> = {
  attention: "bg-honors-400",
  neutral: "bg-ink-300",
  highlight: "bg-success-500",
};

const fmt = (n: number) => n.toFixed(1).replace(".", ",");

export function EvolutionSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="evolucao" aria-labelledby="evolucao-titulo" className={`scroll-mt-20 ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:order-2 lg:col-span-5">
          <SectionTitle id="evolucao-titulo">Notas são dados. Evolução é contexto.</SectionTitle>
          <Lead className="mt-6">
            Uma nota isolada diz pouco. Ao lado do histórico e da frequência, ela mostra se o aluno está avançando,
            estagnado ou precisando de apoio, a tempo de agir.
          </Lead>
        </div>

        <figure ref={ref} className="m-0 lg:order-1 lg:col-span-7">
          <div className="rounded-md border border-line bg-surface">
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <p className="font-heading text-xl font-semibold text-ink900">Evolução do estudante</p>
                <p className="mt-0.5 text-sm text-ink-600">João Silva · 3º Ano A</p>
              </div>
              <ExampleTag />
            </div>

            <div className="px-5 sm:px-6">
              <div
                aria-hidden="true"
                className="hidden grid-cols-[6rem_minmax(0,1fr)_5rem_11rem] gap-x-4 border-b border-line py-3 text-sm text-ink-600 sm:grid"
              >
                <span>Bimestre</span>
                <span>Média</span>
                <span>Frequência</span>
                <span>Situação</span>
              </div>

              <ul>
                {BIMESTRES.map((b, i) => (
                  <li
                    key={b.nome}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2.5 border-t border-line py-4 first:border-t-0 sm:grid-cols-[6rem_minmax(0,1fr)_5rem_11rem]"
                  >
                    <span className="font-semibold text-ink900 sm:font-medium">{b.nome}</span>

                    <span className="flex items-center gap-2 text-sm text-ink-600 sm:hidden">
                      <span className={`h-2 w-2 rounded-full ${DOT[b.marca]}`} aria-hidden="true" />
                      {b.situacao}
                    </span>

                    <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
                      <Bar
                        value={b.media}
                        play={visible}
                        delay={i * 140}
                        tone={b.marca === "attention" ? "attention" : "success"}
                      />
                      <span className="w-8 shrink-0 text-right font-heading text-lg font-semibold tabular text-ink900">
                        <span className="sr-only">Média </span>
                        {fmt(b.media)}
                      </span>
                    </div>

                    <span className="col-span-2 text-sm tabular text-ink-600 sm:col-span-1 sm:text-base sm:text-ink900">
                      <span className="sm:sr-only">Frequência </span>
                      {b.freq}%
                    </span>

                    <span className="hidden items-center gap-2 text-sm text-ink900 sm:flex">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${DOT[b.marca]}`} aria-hidden="true" />
                      {b.situacao}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="border-t border-line px-5 py-4 text-[0.9375rem] leading-relaxed text-ink900 sm:px-6">
              <span className="font-semibold">+2,2 pontos de média ao longo do ano,</span> com frequência em ascensão.
            </p>
          </div>
          <figcaption className="mt-3 text-sm text-ink-600">{EXAMPLE_NOTE}</figcaption>
        </figure>
      </div>
    </section>
  );
}
