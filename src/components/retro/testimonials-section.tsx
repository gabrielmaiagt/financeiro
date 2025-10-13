import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";


type TestimonialsSectionProps = {
  testimonials: ImagePlaceholder[];
  checkoutUrl: string;
}

export function TestimonialsSection({ testimonials, checkoutUrl }: TestimonialsSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-10 shine-effect bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Vídeos Demonstrativos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {[1, 2].map(i => (
                <div key={i} className="aspect-video bg-black rounded-lg flex items-center justify-center border-2 border-gray-600">
                    <PlayCircle className="size-16 text-gray-400" />
                </div>
            ))}
        </div>

        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-10 shine-effect bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Depoimentos</h2>
        
        <div className="flex justify-center">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-sm sm:max-w-lg md:max-w-2xl lg:max-w-4xl"
            >
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4 p-2">
                    <Card className="bg-gray-700 border-gray-600 overflow-hidden h-full">
                      <CardContent className="p-0 flex h-full">
                        <Image
                          src={testimonial.imageUrl}
                          alt={testimonial.description}
                          data-ai-hint={testimonial.imageHint}
                          width={300}
                          height={500}
                          className="object-cover w-full h-full transition-transform hover:scale-105"
                        />
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
        </div>

        <div className="text-center mt-12">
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
