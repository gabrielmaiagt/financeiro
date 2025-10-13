import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Gift, Lock, Download, Clock, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type OfferSectionProps = {
  checkoutUrl: string;
};

const includedItems = [
    { name: "100.000 Jogos Retrô", price: "R$97,00" },
    { name: "Acesso Vitalício", price: "R$49,90" },
    { name: "Instalação em +10 Dispositivos", price: "R$29,90" },
    { name: "Atualizações Futuras (PS, Xbox)", price: "Incalculável" },
    { name: "Garantia Estendida de 60 Dias", price: "Incalculável" },
]

export function OfferSection({ checkoutUrl }: OfferSectionProps) {
  return (
    <section id="oferta" className="py-12 md:py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        
        {/* Card de Oferta */}
        <div className="relative max-w-lg mx-auto bg-card rounded-2xl p-6 md:p-8 border border-secondary/50 shadow-2xl shadow-secondary/20">
          {/* Efeito de brilho */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-purple-600 rounded-2xl blur-lg opacity-75"></div>

          <div className="relative z-10 text-card-foreground">

            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2">
              <Zap className="text-primary" /> E O PREÇO?
            </h2>

            <div className="space-y-3 mb-6 text-sm sm:text-base">
                {includedItems.map(item => (
                    <div key={item.name} className="flex justify-between items-center">
                        <span className="text-muted-foreground">{item.name}</span>
                        <span className={`font-semibold ${item.price.startsWith('R$') ? 'text-muted-foreground line-through' : 'text-secondary'}`}>{item.price}</span>
                    </div>
                ))}
                <div className="flex justify-between items-center pt-2 border-t border-border">
                    <span className="text-muted-foreground font-bold">Total:</span>
                    <span className="font-semibold text-muted-foreground line-through">R$176,80</span>
                </div>
            </div>

            <div className="text-center mb-4">
                <p className="text-lg font-bold text-primary uppercase flex items-center justify-center gap-2"><Gift size={20}/> HOJE POR APENAS:</p>
                <p className="text-6xl sm:text-7xl font-black text-secondary my-2">R$29,90</p>
            </div>
            
            <div className="w-full px-2 sm:px-4">
              <div className="text-center text-xs text-primary mb-1">
                <span>47 de 100 acessos disponíveis</span>
              </div>
              <Progress value={47} className="h-2 bg-secondary/30" indicatorClassName="bg-secondary" />
            </div>

            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full h-16 mt-6 text-lg md:text-xl font-bold text-white rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>
                <Download className="mr-2"/>
                GARANTIR MEU ACESSO
              </a>
            </Button>
            
            <div className="text-center text-sm text-muted-foreground mt-4 flex items-center justify-center gap-2">
                <Clock size={16} className="text-secondary"/>
                <span>Só enquanto durarem as 47 vagas: <span className="font-bold text-secondary tabular-nums">03:52</span></span>
            </div>

            <div className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-2">
                <Lock size={12}/>
                <span>PAGAMENTO 100% SEGURO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
