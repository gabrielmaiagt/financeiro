
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Quote } from "lucide-react";

type OfferSectionProps = {
  price: string;
  checkoutUrl: string;
};

const testimonials = [
  {
    quote: "Nunca tinha usado disco, segui o passo a passo e a janta ficou pronta em 12 minutos!",
    author: "Rita S.",
    avatar: "https://i.postimg.cc/pLgbJKTc/whatsapp-image-2023-12-26-at-13-11-13.avif",
    avatarHint: "person avatar"
  },
  {
    quote: "Receitas simples e muito saborosas. Meu marido viciou na de frango com quiabo!",
    author: "Ana Paula",
    avatar: "https://i.postimg.cc/mkRTNCdW/Oncologista-Pamela-Almeida.jpg",
    avatarHint: "woman avatar"
  },
  {
    quote: "As dicas de fogo fizeram toda a diferença. Virou tradição aqui em casa no fim de semana.",
    author: "Marcelo A.",
    avatar: "https://i.postimg.cc/KYHKNqLS/Captura-de-tela-2025-09-23-190055.png",
    avatarHint: "woman avatar"
  }
];

export function OfferSection({ price, checkoutUrl }: OfferSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-3">
            <Card className="bg-card border-2 border-yellow-500 shadow-xl shadow-yellow-500/10">
              <CardHeader>
                <CardTitle className="text-yellow-500 text-center text-xl md:text-2xl font-bold tracking-wider">
                  VALOR PROMOCIONAL — SOMENTE HOJE
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="mb-6 space-y-2 text-lg text-card-foreground flex flex-col items-center">
                  <li className="flex items-center gap-2"><Check className="text-primary"/> 100 Receitas</li>
                  <li className="flex items-center gap-2"><Check className="text-primary"/> Garantia 7 dias</li>
                  <li className="flex items-center gap-2"><Check className="text-primary"/> Acesso imediato</li>
                </ul>
                <div className="my-6">
                  <p className="text-xl text-muted-foreground line-through">De R$49,90</p>
                  <p className="text-7xl md:text-8xl font-extrabold text-primary my-2">{price}</p>
                </div>
                <Button asChild size="lg" className="w-full h-16 text-2xl font-bold" data-fbq-event="purchase">
                  <a href={checkoutUrl}>Comprar agora</a>
                </Button>
              </CardContent>
              <CardFooter>
                <p className="text-sm text-muted-foreground text-center w-full">
                  Pagamento único. Entrega via e-mail imediatamente após a compra.
                </p>
              </CardFooter>
            </Card>
          </div>
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-3xl font-bold text-center lg:text-left font-headline">O que estão dizendo</h3>
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-border/50">
                <CardContent className="pt-6">
                  <Quote className="size-5 text-primary mb-2" />
                  <p className="text-card-foreground italic mb-4">"{testimonial.quote}"</p>
                  <div className="flex justify-end items-center gap-3">
                    <Avatar className="size-10">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.author} data-ai-hint={testimonial.avatarHint} />
                      <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <p className="font-bold text-right text-card-foreground/80">- {testimonial.author}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
