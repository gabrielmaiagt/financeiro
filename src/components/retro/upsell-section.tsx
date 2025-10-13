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
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-primary rounded-2xl blur-lg opacity-20"></div>

          <div className="relative z-10 text-card-foreground">

            <h2 className="text-3xl md:text-4xl font-black text-primary uppercase">
              Desbloqueie a Era PS2
            </h2>
            <p className="text-lg md:text-xl font-bold text-card-foreground my-4">
              +1.200 clássicos por só <span className="text-primary">+R$19,90</span> <span className="text-muted-foreground line-through text-base">(antes R$69,90)</span>
            </p>
            
            <div className="space-y-2 text-left my-6 max-w-sm mx-auto text-muted-foreground">
                <div className="flex items-center gap-2"><Check className="text-green-500 size-5"/> Compatível com PC/Notebook e PS2</div>
                <div className="flex items-center gap-2"><Check className="text-green-500 size-5"/> Instalação simples • Jogue offline</div>
            </div>

            <div className="bg-background/70 rounded-lg p-4 my-6">
              <p className="text-lg font-bold">Total com o pack retrô: <span className="text-primary">R$49,80</span></p>
            </div>

            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full h-16 text-base sm:text-lg md:text-xl font-bold text-white rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>
                <PlusCircle className="mr-2"/>
                Adicionar PS2 ao meu pedido
              </a>
            </Button>
            <p className="text-xs text-muted-foreground mt-4">
                Acesso imediato • Garantia +60 dias
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
