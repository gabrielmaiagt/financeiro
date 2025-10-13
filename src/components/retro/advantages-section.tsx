import { CheckCircle, Gamepad2, ShieldCheck, Users, Download, Infinity, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";

const advantages: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Gamepad2,
    title: "100.000 Jogos Clássicos",
    description: "O maior e mais completo pacote do mercado para uma vida inteira de nostalgia.",
  },
  {
    icon: Smartphone,
    title: "Jogue em Qualquer Lugar",
    description: "Compatível com PC, Celular, TV Box, Notebook, Tablet e SmartTV Android.",
  },
  {
    icon: Infinity,
    title: "Acesso Vitalício",
    description: "Pague uma única vez e tenha acesso para sempre, incluindo futuras atualizações.",
  },
    {
    icon: Users,
    title: "+50 Mil Clientes Satisfeitos",
    description: "Junte-se à nossa comunidade de fãs de jogos retrô que aprovaram nosso pacote.",
  },
  {
    icon: Download,
    title: "Jogue Offline Onde Estiver",
    description: "Baixe seus jogos favoritos e jogue quando e onde quiser, sem precisar de internet.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia Total de 60 Dias",
    description: "Sua satisfação garantida ou seu dinheiro de volta, sem perguntas. Risco zero.",
  },
];

type AdvantagesSectionProps = {
  checkoutUrl: string;
};

export function AdvantagesSection({ checkoutUrl }: AdvantagesSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-primary uppercase text-center mb-12">
          Por que nosso pacote é <span className="text-secondary">imbatível</span>?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {advantages.map((advantage, index) => (
            <div key={index} className="relative bg-card/50 border border-secondary/20 rounded-xl p-6 group transition-all duration-300 hover:border-secondary/50 hover:shadow-2xl hover:shadow-secondary/10 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-card via-purple-900/10 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="flex-shrink-0 bg-gradient-to-br from-secondary/70 to-purple-800/70 rounded-full p-4 mb-4 border-2 border-secondary/30">
                        <advantage.icon className="size-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-card-foreground uppercase mb-2">{advantage.title}</h3>
                    <p className="text-sm text-muted-foreground">{advantage.description}</p>
                </div>
            </div>
          ))}
        </div>
        <div className="text-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>QUERO OS JOGOS RETRÔ AGORA</a>
            </Button>
        </div>
      </div>
    </section>
  );
}
