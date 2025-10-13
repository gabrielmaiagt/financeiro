import { Button } from '@/components/ui/button';
import { Gift, Infinity, Smartphone, DownloadCloud, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const bonuses: { icon: LucideIcon; title: string; description: string; value: string; isExclusive?: boolean }[] = [
    {
      icon: Infinity,
      title: "Acesso Vitalício",
      description: "Pague uma vez e tenha acesso para sempre, sem mensalidades ou taxas escondidas.",
      value: "R$99,90",
      isExclusive: false,
    },
    {
      icon: Smartphone,
      title: "Instalação em +10 Dispositivos",
      description: "Jogue no seu PC, notebook, celular, TV Box e onde mais quiser, tudo ao mesmo tempo.",
      value: "R$49,90",
      isExclusive: false,
    },
    {
      icon: DownloadCloud,
      title: "Atualizações Futuras",
      description: "Receba novas atualizações com mais jogos (incluindo PS, Xbox) sem custo adicional.",
      value: "Incalculável",
      isExclusive: true,
    },
    {
      icon: ShieldCheck,
      title: "Garantia Estendida de 60 Dias",
      description: "Sua satisfação ou seu dinheiro de volta, sem burocracia. O risco é todo nosso.",
      value: "R$19,90",
      isExclusive: false,
    },
];

type BonusSectionProps = {
    checkoutUrl: string;
};

export function BonusSection({ checkoutUrl }: BonusSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-12">
            Bônus Para Quem Comprar Hoje
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {bonuses.map((bonus, index) => (
            <div key={index} className="relative bg-black/50 border border-secondary/30 rounded-xl overflow-hidden p-6 group">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <Gift className="absolute -top-2 -right-2 size-10 text-secondary/30" />
                <div className="relative z-10 flex gap-6 items-center">
                    <div className="flex-shrink-0 bg-gradient-to-br from-secondary/80 to-purple-800/80 rounded-lg p-4">
                        <bonus.icon className="size-8 text-white" />
                    </div>
                    <div className="flex-grow">
                        <h3 className="font-bold text-lg text-white uppercase">{bonus.title}</h3>
                        <p className="text-sm text-gray-300 mt-1 mb-2">{bonus.description}</p>
                        <span className={`text-xs font-semibold ${bonus.isExclusive ? 'text-secondary' : 'text-gray-400'}`}>
                            {bonus.isExclusive ? bonus.value : `Vale ${bonus.value}`}
                        </span>
                    </div>
                </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/50 transition-transform hover:scale-105 animate-pulse"
          >
            <a href={checkoutUrl}>QUERO MEU PACOTE COM BÔNUS</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
