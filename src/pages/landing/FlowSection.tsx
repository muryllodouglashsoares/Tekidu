import { CONTAINER, Lead, SECTION_Y, SectionTitle } from "./LandingPrimitives";

/**
 * "Como funciona" — única seção em que a sequência é real, por isso é a
 * única com linha do tempo. Horizontal em telas largas, vertical em
 * mobile. Sem números inventados.
 */
const ETAPAS = [
  { titulo: "Dados acadêmicos", detalhe: "Notas, frequência e avaliações lançadas pelos professores.", destaque: false },
  { titulo: "Tekidu", detalhe: "Conecta e organiza tudo em um só lugar, por aluno e por turma.", destaque: true },
  {
    titulo: "Desenvolvimento",
    detalhe: "A evolução bimestre a bimestre fica visível, com pontos fortes e pontos de atenção.",
    destaque: false,
  },
  {
    titulo: "Visão do aluno",
    detalhe: "O estudante acompanha a própria trajetória; a escola enxerga o conjunto.",
    destaque: false,
  },
];

export function FlowSection() {
  return (
    <section
      id="plataforma"
      aria-labelledby="plataforma-titulo"
      className={`scroll-mt-20 border-y border-line bg-surface ${SECTION_Y}`}
    >
      <div className={CONTAINER}>
        <div className="max-w-3xl">
          <SectionTitle id="plataforma-titulo">Dados entram. Evolução emerge.</SectionTitle>
          <Lead className="mt-6 max-w-2xl">
            O Tekidu conecta o que a escola já registra e devolve, para cada pessoa, a visão que faz sentido para o
            seu papel.
          </Lead>
        </div>

        <ol className="relative mt-14 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute bottom-20 left-[5px] top-2 w-px bg-line lg:hidden" />
          <span aria-hidden="true" className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block" />
          {ETAPAS.map((e) => (
            <li key={e.titulo} className="relative pl-9 lg:pl-0 lg:pt-9">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-[7px] h-3 w-3 rounded-full border-2 lg:top-0 ${
                  e.destaque ? "border-ink-700 bg-ink-700" : "border-ink-400 bg-surface"
                }`}
              />
              <h3
                className={`font-heading text-2xl font-semibold tracking-tight ${e.destaque ? "text-ink-700" : "text-ink900"}`}
              >
                {e.titulo}
              </h3>
              <p className="mt-2 max-w-[18rem] leading-relaxed text-ink-600">{e.detalhe}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
