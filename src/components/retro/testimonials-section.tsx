import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Card, CardContent } from "@/components/ui/card";
import { PlayCircle } from 'lucide-react';

type TestimonialsSectionProps = {
  testimonials: ImagePlaceholder[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-10">Vídeos Demonstrativos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {[1, 2].map(i => (
                <div key={i} className="aspect-video bg-black rounded-lg flex items-center justify-center border-2 border-gray-600">
                    <PlayCircle className="size-16 text-gray-400" />
                </div>
            ))}
        </div>

        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-10">Depoimentos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-gray-700 border-gray-600 overflow-hidden">
              <CardContent className="p-0">
                <Image
                  src={testimonial.imageUrl}
                  alt={testimonial.description}
                  data-ai-hint={testimonial.imageHint}
                  width={300}
                  height={500}
                  className="object-cover w-full h-auto transition-transform hover:scale-105"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
