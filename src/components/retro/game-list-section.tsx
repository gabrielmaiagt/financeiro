import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from "@/components/ui/button";

type GameListSectionProps = {
  checkoutUrl: string;
  gameCovers: ImagePlaceholder[];
};

export function GameListSection({ checkoutUrl, gameCovers }: GameListSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-gray-900">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase mb-10 shine-effect bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Lista de Alguns Jogos</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 max-w-2xl mx-auto">
          {gameCovers.map((cover, index) => (
            <div key={index} className="rounded-lg overflow-hidden shadow-lg border-2 border-gray-700">
              <Image
                src={cover.imageUrl}
                alt={cover.description}
                data-ai-hint={cover.imageHint}
                width={200}
                height={150}
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>
        <Button variant="link" className="text-yellow-400 hover:text-yellow-300 text-base sm:text-lg mt-8">
          CLIQUE AQUI PARA VER A LISTA DE MAIS JOGOS
        </Button>
        <div className="mt-10">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/50 transition-transform hover:scale-105 animate-pulse"
          >
            <a href={checkoutUrl}>QUERO OS JOGOS RETRÔ POR R$29,90</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
