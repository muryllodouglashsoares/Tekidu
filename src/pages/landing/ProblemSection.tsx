import { CONTAINER, Lead, SECTION_Y, SectionTitle } from "./LandingPrimitives";

const PROBLEMAS = [
  {
    titulo: "Informações acadêmicas sem conexão",
    detalhe: "Notas, frequência e avaliações vivem em lugares diferentes e não se encontram.",
  },
  {
    titulo: "Professores sem visão do contexto do aluno",
    detalhe: "Cada docente enxerga só a própria disciplina, sem o histórico completo.",
  },
  {
    titulo: "Gestão reativa, não proativa",
    detalhe: "O problema só aparece no fim do bimestre, quando já é difícil agir.",
  },
  {
    titulo: "Alunos sem consciência da própria evolução",
    detalhe: "Sem uma visão clara, o estudante não vê o quanto avançou nem onde precisa de ajuda.",
  },
];

export function ProblemSection() {
  return (
    <section id="problema" aria-labelledby="problema-titulo" className={`scroll-mt-20 border-t border-line ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-5">
          <SectionTitle id="problema-titulo">Dados fragmentados. Evolução invisível.</SectionTitle>
          <Lead className="mt-6">
            Planilhas, cadernos, diários dispersos. Notas em um sistema, frequência em outro, avaliações perdidas. A
            trajetória do aluno existe, mas ninguém consegue enxergá-la com clareza.
          </Lead>
        </div>

        <ul className="border-b border-line lg:col-span-7">
          {PROBLEMAS.map((p) => (
            <li key={p.titulo} className="grid gap-1.5 border-t border-line py-6 sm:grid-cols-[2fr_3fr] sm:gap-8">
              <h3 className="text-lg font-semibold leading-snug text-ink900">{p.titulo}</h3>
              <p className="leading-relaxed text-ink-600">{p.detalhe}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
