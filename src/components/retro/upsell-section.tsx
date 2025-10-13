import { Button } from "@/components/ui/button";
import { Check, PlusCircle } from "lucide-react";

type UpsellSectionProps = {
  checkoutUrl: string;
};

export function UpsellSection({ checkoutUrl }: UpsellSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-gray-900">
      <div className="container mx-auto px-4 max-w-lg text-center">
        <div className="relative bg-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-primary/50 shadow-2xl shadow-primary/20">
          {/* Efeito de brilho */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-75 animate-pulse"></div>

          <div className="relative z-10 text-white">

            <p className="text-xl md:text-2xl font-bold text-white uppercase">OFERTA COMBO</p>
            <h2 className="text-2xl md:text-3xl font-black text-yellow-400 uppercase my-4">
              ADICIONE +1200 JOGOS DE PLAYSTATION 2 POR APENAS +R$19,90
            </h2>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">
              Só o pacote de PS2 custa R$69,90, mas no combo ele sai por um valor simbólico.
            </p>

            <div className="grid grid-cols-2 gap-4 text-left my-8 max-w-sm mx-auto text-sm sm:text-base">
                <div className="flex items-center gap-2"><Check className="text-green-500"/> PC & NOTEBOOK</div>
                <div className="flex items-center gap-2"><Check className="text-green-500"/> CONSOLE PS2</div>
                <div className="flex items-center gap-2"><Check className="text-green-500"/> BÔNUS P/ CELULAR</div>
                <div className="flex items-center gap-2"><Check className="text-green-500"/> E MAIS...</div>
            </div>
            
            <div className="bg-gray-900 rounded-lg p-4 my-8">
              <p className="text-sm sm:text-lg text-gray-400">100.000 Jogos Retrô <span className="font-bold text-yellow-400">R$29,90</span></p>
              <p className="text-sm sm:text-lg text-gray-400">+ 1200 Jogos de PS2 <span className="font-bold text-yellow-400">R$19,90</span></p>
              <div className="h-px bg-gray-700 my-2"></div>
              <p className="text-xl sm:text-3xl font-bold text-white mt-2">Total <span className="text-yellow-400">R$49,80</span></p>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full h-16 text-base sm:text-lg md:text-xl font-bold bg-secondary hover:bg-red-700 text-white rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105 animate-pulse"
            >
              <a href={checkoutUrl}>
                <PlusCircle className="mr-2"/>
                QUERO O COMBO COMPLETO
              </a>
            </Button>
            <Button variant="link" className="text-yellow-400 hover:text-yellow-300 text-xs sm:text-sm mt-4">
                CLIQUE PARA VER A LISTA DE JOGOS DE PS2
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
