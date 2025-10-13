import { Button } from "@/components/ui/button";

type OfferSectionProps = {
  checkoutUrl: string;
};

export function OfferSection({ checkoutUrl }: OfferSectionProps) {
  return (
    <section id="oferta" className="py-12 md:py-20 bg-gray-900 scroll-mt-20">
      <div className="container mx-auto px-4">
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
