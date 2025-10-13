"use client";

import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

type GameListSectionProps = {
  checkoutUrl: string;
  gameCovers: ImagePlaceholder[];
};

export function GameListSection({ checkoutUrl, gameCovers }: GameListSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-primary uppercase mb-10">Lista de Alguns Jogos</h2>

        <Carousel
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnInteraction: true,
            }),
          ]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {gameCovers.map((cover, index) => (
              <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                <div className="rounded-lg overflow-hidden shadow-lg border-2 border-border">
                  <Image
                    src={cover.imageUrl}
                    alt={cover.description}
                    data-ai-hint={cover.imageHint}
                    width={200}
                    height={150}
                    className="w-full h-auto object-cover aspect-[3/4]"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <Button variant="link" className="text-primary hover:text-primary/80 text-base sm:text-lg mt-8">
          CLIQUE AQUI PARA VER A LISTA DE MAIS JOGOS
        </Button>
        <div className="mt-10">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
          >
            <a href={checkoutUrl}>QUERO OS JOGOS RETRÔ POR R$29,90</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
