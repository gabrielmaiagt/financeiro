import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

type UpsellSectionProps = {
  checkoutUrl: string;
};

export function UpsellSection({ checkoutUrl }: UpsellSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-gray-900">
      <div className="container mx-auto px-4 max-w-lg text-center">
        <div className="relative bg-black/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-secondary/50 shadow-2xl shadow-secondary/20">
          {/* Efeito de brilho */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-purple-600 rounded-2xl blur-lg opacity-60 animate-pulse"></div>

          <div className="relative z-10 text-white">

            <p className="text-xl md:text-2xl font-bold text-white uppercase">Oferta Adicional Abaixo</p>
            <h2 className="text-2xl md:text-3xl font-black text-yellow-400 uppercase my-4">
              QUER ADICIONAR + 1200 JOGOS DE (PLAYSTATION 2) POR + R$19,90?
            </h2>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">
              Só os jogos de Play 2 custam 69,90, mas adquirindo o combo eles saem por apenas +19,90.
            </p>

            <div className="grid grid-cols-2 gap-4 text-left my-8 max-w-sm mx-auto text-sm sm:text-base">
                <div className="flex items-center gap-2"><Check className="text-green-500"/> PC</div>
                <div className="flex items-center gap-2"><Check className="text-green-500"/> NOTEBOOK</div>
                <div className="flex items-center gap-2"><Check className="text-green-500"/> CONSOLE PS2</div>
                <div className="flex items-center gap-2"><Check className="text-green-500"/> BÔNUS PRA CELULAR</div>
            </div>
            
            <div className="bg-gray-900 rounded-lg p-4 my-8">
              <p className="text-sm sm:text-lg text-gray-400">100.000 Jogos Retrô <span className="font-bold text-yellow-400">R$29,90</span></p>
              <p className="text-sm sm:text-lg text-gray-400">+ 1200 Jogos de (PlayStation 2) <span className="font-bold text-yellow-400">R$19,90</span></p>
              <p className="text-xl sm:text-3xl font-bold text-white mt-2">Total <span className="text-yellow-400">R$49,80</span></p>
            </div>

            <Button
              asChild
              size="lg"
              className="w-full h-16 text-base sm:text-lg md:text-xl font-bold bg-secondary hover:bg-red-700 text-white rounded-lg shadow-lg shadow-secondary/30 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>QUERO O COMBO COMPLETO POR R$49,80</a>
            </Button>
            <Button variant="link" className="text-yellow-400 hover:text-yellow-300 text-xs sm:text-sm mt-4">
                CLIQUE AQUI PARA VER A LISTA DE JOGOS DE (PLAYSTATION 02)
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
