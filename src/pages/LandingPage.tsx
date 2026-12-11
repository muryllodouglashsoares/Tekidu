import { LandingNavbar } from "./landing/LandingNavbar";
import { HeroSection } from "./landing/HeroSection";
import { ProblemSection } from "./landing/ProblemSection";
import { FlowSection } from "./landing/FlowSection";
import { EvolutionSection } from "./landing/EvolutionSection";
import { PersonasSection } from "./landing/PersonasSection";
import { SecuritySection } from "./landing/SecuritySection";
import { ClosingCtaSection } from "./landing/ClosingCtaSection";
import { LandingFooter } from "./landing/LandingFooter";

/**
 * Landing Page do Tekidu. Direção "boletim editorial": fundo neutro,
 * azul como identidade, linhas finas como estrutura, Literata nos
 * títulos e exemplos feitos com o vocabulário real do produto (sempre
 * rotulados como exemplo). Cores e Dark Mode vêm dos tokens globais
 * (src/index.css + ThemeContext).
 */
export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans">
      <LandingNavbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <FlowSection />
        <EvolutionSection />
        <PersonasSection />
        <SecuritySection />
        <ClosingCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
