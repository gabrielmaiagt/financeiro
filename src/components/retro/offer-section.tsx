import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Gift } from 'lucide-react';

type OfferSectionProps = {
  checkoutUrl: string;
};

const bonuses = [
  "INSTALAÇÃO EM + 10 DISPOSITIVOS",
  "ACESSO VITALÍCIO",
  "ATUALIZAÇÕES FUTURAS PS3,PS4,PS5",
  "ATUALIZAÇÕES FUTURAS, TODOS XBOX",
  "E MUITO MAIS...",
  "GARANTIA ESTENDIDA"
];

export function OfferSection({ checkoutUrl }: OfferSectionProps) {
  return (
    <section id="oferta" className="py-12 md:py-20 bg-gray-800 scroll-mt-20">
      <div className="container mx-auto px-4">
        
        {/* Conteúdo dos Bônus */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center mb-12 md:mb-20 max-w-4xl mx-auto">
          <div className="text-center md:text-left">
             <div className="flex justify-center md:hidden mb-8">
              <Image
                src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
                alt="Mario"
                data-ai-hint="mario character"
                width={200}
                height={174}
                className="object-contain"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase mb-4">Bônus</h2>
            <p className="text-lg text-white mb-6">Comprando <span className="text-secondary font-bold">Hoje, mas somente hoje!</span> Vamos dar de BRINDE:</p>
            <div className="space-y-4 mb-8 text-left max-w-md mx-auto md:mx-0">
              {bonuses.map((bonus, index) => (
                <div key={index} className="flex items-center gap-3 bg-gray-700/50 p-3 rounded-lg">
                  <Gift className="size-6 text-yellow-400 flex-shrink-0" />
                  <span className="flex-1 text-sm sm:text-base font-semibold text-white">{bonus}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <Image
              src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
              alt="Mario"
              data-ai-hint="mario character"
              width={300}
              height={261}
              className="object-contain"
            />
          </div>
        </div>

        {/* Card de Oferta */}
        <div className="max-w-2xl mx-auto bg-black/50 backdrop-blur-sm border-2 border-yellow-400 rounded-2xl p-6 md:p-8 shadow-lg shadow-yellow-500/20">
          <div className="text-center mb-4">
            <p className="text-lg text-white">PROMOÇÃO 70% OFF</p>
            <p className="text-2xl font-bold text-secondary">DIA DAS CRIANÇAS</p>
          </div>
          <p className="text-lg text-gray-300 text-center">De <span className="line-through">R$97,00</span> por apenas</p>
          <p className="text-5xl sm:text-6xl md:text-7xl font-black text-yellow-400 my-2 text-center">R$29,90</p>
          
          <Button
            asChild
            size="lg"
            className="w-full h-16 text-lg md:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/30 transition-transform hover:scale-105"
          >
            <a href={checkoutUrl}>QUERO OS JOGOS POR R$29,90</a>
          </Button>
          <p className="text-xs text-gray-400 mt-3 text-center">Pagamento Único no Cartão ou Pix!</p>
        </div>
      </div>
    </section>
  );
}