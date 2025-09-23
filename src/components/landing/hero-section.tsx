import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Utensils, Users, Disc3 } from "lucide-react";
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type HeroSectionProps = {
  price: string;
  checkoutUrl: string;
  heroImage: ImagePlaceholder;
  avatars: ImagePlaceholder[];
};

export function HeroSection({ price, checkoutUrl, heroImage, avatars }: HeroSectionProps) {
  const badges = [
    { icon: <CheckCircle className="size-5" />, text: "Passo a passo simples" },
    { icon: <Utensils className="size-5" />, text: "Ingredientes fáceis" },
    { icon: <Users className="size-5" />, text: "Rende pra família" },
    { icon: <Disc3 className="size-5" />, text: "Funciona em qualquer disco" },
  ];

  const isScrollLink = checkoutUrl.startsWith('#');

  return (
    <section className="w-full pt-8 pb-12 md:pt-12 md:pb-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <Badge variant="secondary" className="mb-4">
          Acesso imediato • Garantia 7 dias
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline text-foreground">
          100 Receitas Para{' '}
          <span className="text-destructive">Disco de Arado</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          Aprenda a fazer comida da roça em menos de 15 minutos, mesmo que você não saiba cozinhar. Receitas testadas, passo a passo — sem técnicas complicadas, só o sabor da roça.
        </p>

        <div className="relative w-full max-w-4xl mx-auto mb-8">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            width={1200}
            height={800}
            priority
            className="object-contain rounded-2xl shadow-2xl w-full h-auto"
          />
        </div>

        <Button
          asChild
          size="lg"
          className="h-14 text-lg font-bold w-full max-w-sm mx-auto shadow-lg shadow-primary/20 transition-transform hover:scale-105"
          data-fbq-event={!isScrollLink ? "purchase" : undefined}
        >
          {/* <!-- VARIÁVEL: CHECKOUT_URL --> */}
          <a href={checkoutUrl}>Garantir por {price}</a>
        </Button>
        <div className="flex items-center justify-center mt-6 space-x-2">
          <div className="flex -space-x-2">
            {avatars.map((avatar, i) => (
              <Avatar key={avatar.id} className="border-2 border-background">
                {/* <!-- VARIÁVEL: AVATAR --> */}
                <AvatarImage src={avatar.imageUrl} alt={`${avatar.description} ${i+1}`} data-ai-hint={avatar.imageHint} />
                <AvatarFallback>C</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <p className="text-sm text-muted-foreground font-medium">
            1.000+ cozinheiros iniciantes aprovam
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center gap-2 text-center p-3 rounded-lg bg-card border">
              <div className="text-primary">{badge.icon}</div>
              <p className="text-sm font-semibold text-card-foreground">{badge.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
