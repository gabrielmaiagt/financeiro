import { Button } from "@/components/ui/button";
import { Check, PlusCircle } from "lucide-react";

type UpsellSectionProps = {
  checkoutUrl: string;
};

export function UpsellSection({ checkoutUrl }: UpsellSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-lg text-center">
        <div className="relative bg-card rounded-2xl p-6 md:p-8 border border-primary/30 shadow-2xl shadow-primary/10">
          {/* Efeito de brilho */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-2xl blur-lg opacity-20"></div>

          <div className="relative z-10 text-card-foreground">

            <p className="text-xl md:text-2xl font-bold text-card-foreground uppercase">OFERTA COMBO</p>
            <h2 className="text-2xl md:text-3xl font-black text-primary uppercase my-4">
              ADICIONE +1200 JOGOS DE PLAYSTATION 2 POR APENAS +R$19,90
            </h2>
            <p className="text-muted-foreground mb-6 text-sm sm:text-base">
              Só o pacote de PS2 custa R$69,90, mas no combo ele sai por um valor simbólico.
            </p>

            <div className="grid grid-cols-2 gap-4 text-left my-8 max-w-sm mx-auto text-sm sm:text-base">
                <div className="flex items-center gap-2"><Check className="text-secondary"/> PC & NOTEBOOK</div>
                <div className="flex items-center gap-2"><Check className="text-secondary"/> CONSOLE PS2</div>
                <div className="flex items-center gap-2"><Check className="text-secondary"/> BÔNUS P/ CELULAR</div>
                <div className="flex items-center gap-2"><Check className="text-secondary"/> E MAIS...</div>
            </div>
            
            <div className="bg-background/70 rounded-lg p-4 my-8">
              <div className="flex justify-between items-center text-sm sm:text-lg">
                <p className="text-muted-foreground">100.000 Jogos Retrô</p>
                <p className="font-bold text-primary">R$29,90</p>
              </div>
              <div className="flex justify-between items-center text-sm sm:text-lg mt-1">
                <p className="text-muted-foreground">+ 1200 Jogos de PS2</p>
                <p className="font-bold text-primary">R$19,90</p>
              </div>
              <div className="h-px bg-border my-3"></div>
              <div className="flex justify-between items-center text-xl sm:text-3xl font-bold text-card-foreground mt-2">
                <p>Total</p>
                <p className="text-primary">R$49,80</p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full h-16 text-base sm:text-lg md:text-xl font-bold text-white rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>
                <PlusCircle className="mr-2"/>
                QUERO O COMBO COMPLETO
              </a>
            </Button>
            <Button variant="link" className="text-primary hover:text-primary/80 text-xs sm:text-sm mt-4">
                CLIQUE PARA VER A LISTA DE JOGOS DE PS2
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
