
import { Button } from "@/components/ui/button";
import { Check, PlusCircle, Star } from "lucide-react";

type UpsellSectionProps = {
  checkoutUrl: string;
};

export function UpsellSection({ checkoutUrl }: UpsellSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-xl text-center">
        <div className="relative">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-secondary via-purple-500 to-yellow-400 rounded-2xl blur-xl opacity-80 transition-all"></div>
          <div className="relative bg-card rounded-2xl p-6 md:p-8 border border-border">

            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="bg-secondary text-secondary-foreground text-sm font-bold uppercase px-4 py-1 rounded-full shadow-lg flex items-center gap-2">
                <Star className="size-4" />
                Oferta Mais Popular
              </div>
            </div>

            <div className="relative z-10 text-card-foreground">

              <h2 className="text-3xl md:text-4xl font-black text-secondary uppercase mt-6">
                Desbloqueie a Era PS2
              </h2>
              <p className="text-lg md:text-xl font-bold text-card-foreground my-4">
                +1.200 clássicos por só <span className="text-secondary">+R$10,00</span> <span className="text-muted-foreground line-through text-base">(de R$69,90)</span>
              </p>
              
              <div className="space-y-2 text-left my-6 max-w-sm mx-auto text-muted-foreground">
                  <div className="flex items-center gap-2"><Check className="text-green-500 size-5"/> Tudo do pacote retrô incluso</div>
                  <div className="flex items-center gap-2"><Check className="text-green-500 size-5"/> Compatível com PC/Notebook, PS2, Celular e Tablet</div>
                  <div className="flex items-center gap-2"><Check className="text-green-500 size-5"/> Instalação simples • Jogue offline</div>
              </div>

              <div className="bg-background/70 rounded-lg p-4 my-8">
                <p className="text-2xl font-bold">Total com Desconto:</p>
                <p className="text-5xl md:text-6xl font-black text-secondary">R$29,90</p>
              </div>

              <Button
                asChild
                size="lg"
                variant="secondary"
                className="w-full h-20 text-xl sm:text-2xl font-bold text-white rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
              >
                <a href={checkoutUrl}>
                  <PlusCircle className="mr-3 size-7"/>
                  SIM, QUERO O COMBO!
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-4">
                  Acesso imediato • Garantia Incondicional de 67 Dias
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
