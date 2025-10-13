import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

type UpsellSectionProps = {
  checkoutUrl: string;
};

export function UpsellSection({ checkoutUrl }: UpsellSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-gray-900">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <div className="border-4 border-secondary rounded-2xl p-6 md:p-10 bg-gray-800 shadow-lg shadow-secondary/20">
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
            <p className="text-sm sm:text-lg line-through text-gray-500">100.000 Jogos Retrô <span className="text-yellow-400">R$29,90</span></p>
            <p className="text-sm sm:text-lg line-through text-gray-500">+ 1200 Jogos de (PlayStation 2) <span className="text-yellow-400">R$19,90</span></p>
            <p className="text-xl sm:text-3xl font-bold text-white mt-2">Total R$49,80</p>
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
    </section>
  );
}
