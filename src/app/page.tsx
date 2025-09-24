
import dynamic from 'next/dynamic';
import { HeroSection } from '@/components/landing/hero-section';
import { HowItWorksSection } from '@/components/landing/how-it-works-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { OfferSection } from '@/components/landing/offer-section';
import { SiteFooter } from '@/components/landing/footer';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { TimerBar } from '@/components/landing/timer-bar';

// Lazy load components that are below the fold
const GuaranteeSection = dynamic(() =>
  import('@/components/landing/guarantee-section').then((mod) => mod.GuaranteeSection)
);
const FaqSection = dynamic(() =>
  import('@/components/landing/faq-section').then((mod) => mod.FaqSection)
);

// --- VARIÁVEIS ---
const CHECKOUT_URL = "https://seguropagamentos.com.br/arado?back_redirect_url=https://SEU_DOMINIO_AQUI/backredirect";
const WHATSAPP_URL = "https://wa.me/5571991511702?text=Tenho%20d%C3%BAvidas%20sobre%20as%20100%20Receitas";
const PRECO = "R$ 10,00";
// -----------------

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-disco');
  const mockupImage = PlaceHolderImages.find(p => p.id === 'mockup-kit');
  const avatars = [
    PlaceHolderImages.find(p => p.id === 'avatar-1'),
    PlaceHolderImages.find(p => p.id === 'avatar-2'),
    PlaceHolderImages.find(p => p.id === 'avatar-3'),
  ].filter((p): p is ImagePlaceholder => Boolean(p));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TimerBar duration={15 * 60} />
      <main className="flex-1">
        <HeroSection 
          price={PRECO} 
          checkoutUrl="#offer-section"
          heroImage={heroImage!} 
          avatars={avatars}
        />
        <HowItWorksSection />
        <FeaturesSection 
          checkoutUrl="#offer-section"
          mockupImage={mockupImage!}
        />
        <div id="offer-section">
          <OfferSection price={PRECO} checkoutUrl={CHECKOUT_URL} />
        </div>
        <GuaranteeSection checkoutUrl="#offer-section" />
        <FaqSection checkoutUrl="#offer-section" whatsappUrl={WHATSAPP_URL} />
      </main>
      <SiteFooter whatsappUrl={WHATSAPP_URL} />
    </div>
  );
}
