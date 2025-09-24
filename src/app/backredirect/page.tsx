
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { HeroSection } from '@/components/landing/hero-section';
import { HowItWorksSection } from '@/components/landing/how-it-works-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { OfferSection } from '@/components/landing/offer-section';
import { SiteFooter } from '@/components/landing/footer';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { TimerBar } from '@/components/landing/timer-bar';
import { Badge } from '@/components/ui/badge';

// Lazy load components that are below the fold
const GuaranteeSection = dynamic(() =>
  import('@/components/landing/guarantee-section').then((mod) => mod.GuaranteeSection)
);
const FaqSection = dynamic(() =>
  import('@/components/landing/faq-section').then((mod) => mod.FaqSection)
);

// --- VARIÁVEIS ---
// IMPORTANTE: Substitua pela sua URL de checkout de R$6,90
const CHECKOUT_URL = "https://seguropagamentos.com.br/backarado"; 
const WHATSAPP_URL = "https://wa.me/5571991511702?text=Tenho%20d%C3%BAvidas%20sobre%20as%20100%20Receitas";
const PRECO = "R$ 6,90";
// -----------------

export default function BackRedirectPage() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-disco');
  const mockupImage = PlaceHolderImages.find(p => p.id === 'mockup-kit');
  const avatars = [
    PlaceHolderImages.find(p => p.id === 'avatar-1'),
    PlaceHolderImages.find(p => p.id === 'avatar-2'),
    PlaceHolderImages.find(p => p.id === 'avatar-3'),
  ].filter((p): p is ImagePlaceholder => Boolean(p));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TimerBar duration={10 * 60} />
      <main className="flex-1">
         <section className="w-full pt-8 pb-12 md:pt-12 md:pb-24 bg-background">
            <div className="container mx-auto px-4 text-center">
                <Badge variant="destructive" className="mb-4 text-base">
                    ESPERE! Oferta Especial Para Você
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline text-foreground">
                Sua <span className="text-destructive">ÚLTIMA CHANCE</span> de Levar as 100 Receitas
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground mb-8">
                Vimos que você não finalizou a compra. Por isso, estamos liberando um desconto exclusivo para você levar tudo agora por um preço que não vai se repetir.
                </p>

                <div className="relative w-full max-w-4xl mx-auto mb-8">
                    <Image
                        src={heroImage!.imageUrl}
                        alt={heroImage!.description}
                        data-ai-hint={heroImage!.imageHint}
                        width={1200}
                        height={800}
                        priority
                        className="object-contain rounded-2xl shadow-2xl w-full h-auto"
                    />
                </div>
                
                <div id="offer-section">
                 <OfferSection price={PRECO} checkoutUrl={CHECKOUT_URL} />
                </div>
            </div>
        </section>
        <GuaranteeSection checkoutUrl={CHECKOUT_URL} />
        <FaqSection checkoutUrl={CHECKOUT_URL} whatsappUrl={WHATSAPP_URL} />
      </main>
      <SiteFooter whatsappUrl={WHATSAPP_URL} />
    </div>
  );
}
