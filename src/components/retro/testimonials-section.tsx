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

const demoVideos = [
  "https://www.youtube.com/embed/cGhzUvlhyZo",
  "https://www.youtube.com/embed/u8SkwaAuZuk",
  "https://www.youtube.com/embed/94rRuVqJ9LU",
]

export function TestimonialsSection({ testimonials, checkoutUrl }: TestimonialsSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-primary uppercase text-center mb-10">Vídeos Demonstrativos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
            {demoVideos.map((videoSrc, index) => (
                <div key={index} className="aspect-video bg-background rounded-lg overflow-hidden border-2 border-border">
                    <iframe
                      src={videoSrc}
                      title={`Vídeo Demonstrativo ${index + 1}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                </div>
            ))}
        </div>

        <h2 className="text-3xl md:text-4xl font-black text-primary uppercase text-center mb-10">Depoimentos</h2>
        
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
                    <Card className="bg-muted border-border overflow-hidden h-full">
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
