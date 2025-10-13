import Image from 'next/image';
import { Button } from "@/components/ui/button";
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { PlayCircle } from 'lucide-react';

type HeroSectionProps = {
  checkoutUrl: string;
  heroImage: ImagePlaceholder;
};

export function HeroSection({ checkoutUrl, heroImage }: HeroSectionProps) {
  return (
    <section className="w-full pt-12 md:pt-20 pb-12 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/80 to-transparent z-10" />
      <div className="absolute inset-0 opacity-30">
        <Image
          src={heroImage.imageUrl}
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-20">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-4 text-white uppercase" style={{ textShadow: '0 4px 8px rgba(0,0,0,0.5)' }}>
          JOGOS RETRÔ
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-2xl text-yellow-300 font-bold mb-4 uppercase">
          REVIVA ESSA NOSTALGIA NOVAMENTE
        </p>
        
        <div className="flex justify-center mb-8">
            <Image 
                src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
                alt="Mario"
                width={200}
                height={174}
                className="object-contain"
                data-ai-hint="mario character"
            />
        </div>

        <div className="max-w-2xl mx-auto bg-black/50 backdrop-blur-sm border-2 border-yellow-400 rounded-2xl p-6 md:p-8 shadow-lg shadow-yellow-500/20">
            <div className="text-center mb-4">
                <p className="text-lg text-white">PROMOÇÃO 70% OFF</p>
                <p className="text-2xl font-bold text-secondary">DIA DAS CRIANÇAS</p>
            </div>
            <p className="text-lg text-gray-300">De <span className="line-through">R$97,00</span> por apenas</p>
            <p className="text-5xl sm:text-6xl md:text-7xl font-black text-yellow-400 my-2">R$29,90</p>
            
            <Button
              asChild
              size="lg"
              className="w-full h-16 text-lg md:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/30 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>QUERO OS JOGOS POR R$29,90</a>
            </Button>
             <p className="text-xs text-gray-400 mt-3">Pagamento Único no Cartão ou Pix!</p>
        </div>

        <div className="max-w-3xl mx-auto mt-10">
           <h2 className="text-xl md:text-3xl font-bold text-white mb-4">
            Já imaginou voltar no tempo e vivenciar aqueles momentos incríveis jogando os melhores Games do passado?
          </h2>
          <p className="text-yellow-400 font-semibold text-lg md:text-xl">Você terá Diversão Garantida!!!</p>
        </div>
      </div>
    </section>
  );
}
