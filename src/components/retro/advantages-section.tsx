import { CheckCircle, Gamepad2, ShieldCheck, Users, Download, Infinity, Smartphone, MonitorSmartphone, Tv, Gamepad, Puzzle, Star, DownloadCloud, LifeBuoy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Image from "next/image";

const advantages: { icon: LucideIcon; title: string; }[] = [
    {
        icon: MonitorSmartphone,
        title: "TODOS OS DISPOSITIVOS",
    },
    {
        icon: Users,
        title: "INSTALE EM ATÉ 10 APARELHOS",
    },
    {
        icon: DownloadCloud,
        title: "JOGUE QUANDO E ONDE QUISER",
    },
    {
        icon: Tv,
        title: "VÍDEO TUTORIAL PARA CADA DISPOSITIVO",
    },
    {
        icon: Star,
        title: "DIVERSÃO 100% GARANTIDA",
    },
    {
        icon: Puzzle,
        title: "100% PURA NOSTALGIA",
    },
    {
        icon: Gamepad,
        title: "COMPATÍVEL COM TODOS OS CONTROLES",
    },
    {
        icon: LifeBuoy,
        title: "SUPORTE ESPECIALIZADO",
    }
];

type AdvantagesSectionProps = {
  checkoutUrl: string;
};

export function AdvantagesSection({ checkoutUrl }: AdvantagesSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-primary uppercase text-center mb-12">
          Vantagens do nosso Pacote Retrô
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto mb-12">
          {advantages.map((advantage, index) => (
            <div key={index} className="relative bg-card/50 border border-secondary/20 rounded-xl p-4 group transition-all duration-300 hover:border-secondary/50 hover:shadow-2xl hover:shadow-secondary/10 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-card via-purple-900/10 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="flex-shrink-0 bg-gradient-to-br from-secondary/70 to-purple-800/70 rounded-full p-3 mb-3 border-2 border-secondary/30">
                        <advantage.icon className="size-6 text-white" />
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-card-foreground uppercase leading-tight">{advantage.title}</h3>
                </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center my-8 md:my-12">
            <Image
                src="https://i.postimg.cc/Tw5LFFgQ/Sao-de-25-Mil-Jogos-Retro-2-768x768-1-300x300.webp"
                alt="Coleção de jogos retrô"
                width={300}
                height={300}
                className="rounded-lg shadow-lg"
                data-ai-hint="retro games collection"
            />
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
