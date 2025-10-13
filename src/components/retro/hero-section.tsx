import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

type HeroSectionProps = {
  checkoutUrl: string;
  heroImage: ImagePlaceholder;
};

export function HeroSection({ checkoutUrl, heroImage }: HeroSectionProps) {
  return (
    <section className="w-full pt-12 md:pt-20 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card via-card/80 to-transparent z-10" />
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
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-4 text-card-foreground uppercase bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-green-400 to-cyan-400">
          JOGOS RETRÔ
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-2xl text-primary font-bold mb-4 uppercase">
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

        <div className="max-w-3xl mx-auto mt-10">
           <h2 className="text-xl md:text-3xl font-bold text-card-foreground mb-4">
            Já imaginou voltar no tempo e vivenciar aqueles momentos incríveis jogando os melhores Games do passado?
          </h2>
          <p className="text-primary font-semibold text-lg md:text-xl mb-8">Você terá Diversão Garantida!!!</p>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
          >
            <a href={checkoutUrl}>QUERO OS JOGOS POR R$29,90</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
