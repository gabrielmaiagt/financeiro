import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type FeaturesSectionProps = {
  checkoutUrl: string;
  mockupImage: ImagePlaceholder;
}

export function FeaturesSection({ checkoutUrl, mockupImage }: FeaturesSectionProps) {
  const features = [
    "Receitas rápidas (10–15 min) para o dia a dia",
    "Carnes, legumes, frango, peixe, linguiça, acompanhamentos",
    "Medidas simples e instruções claras (sem segredo)",
    "Dicas de fogo, tempo e ponto no disco",
    "Lista de compras prática p/ economizar",
  ];

  const isScrollLink = checkoutUrl.startsWith('#');

  return (
    <section className="py-12 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-headline">O que você vai <span className="text-primary">encontrar</span></h2>
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="size-6 text-primary flex-shrink-0 mt-1" />
                  <span className="text-lg text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="w-full sm:w-auto text-lg h-12" data-fbq-event={!isScrollLink ? "purchase" : undefined}>
              <a href={checkoutUrl}>Quero começar agora</a>
            </Button>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            {/* <!-- VARIÁVEL: IMG_MOCKUP --> */}
            <Image
              src={mockupImage.imageUrl}
              alt={mockupImage.description}
              data-ai-hint={mockupImage.imageHint}
              width={400}
              height={500}
              className="rounded-lg shadow-2xl object-contain transform transition-transform hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
