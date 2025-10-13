import { HeroSection } from '@/components/retro/hero-section';
import { ConsolesSection } from '@/components/retro/consoles-section';
import { AdvantagesSection } from '@/components/retro/advantages-section';
import { TestimonialsSection } from '@/components/retro/testimonials-section';
import { FaqSection } from '@/components/retro/faq-section';
import { SiteFooter } from '@/components/retro/footer';
import { GameListSection } from '@/components/retro/game-list-section';
import { UpsellSection } from '@/components/retro/upsell-section';
import { GuaranteeSection } from '@/components/retro/guarantee-section';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { OfferSection } from '@/components/retro/offer-section';
import { BonusSection } from '@/components/retro/bonus-section';
import { TrustBadgesSection } from '@/components/retro/trust-badges-section';
import Image from 'next/image';

// --- VARIÁVEIS ---
const CHECKOUT_URL = "https://seguropagamentos.com.br/arado"; // Substituir pelo link de checkout principal
const CHECKOUT_URL_COMBO = "#"; // Substituir pelo link de checkout do combo
// -----------------

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'retro-hero');
  const testimonials = PlaceHolderImages.filter(p => p.id.startsWith('testimonial-'));
  const gameCovers = PlaceHolderImages.filter(p => p.id.startsWith('game-cover-'));

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <HeroSection 
          checkoutUrl="#oferta"
          heroImage={heroImage!}
        />
        <ConsolesSection checkoutUrl="#oferta" />
        <AdvantagesSection checkoutUrl="#oferta" />
        <GameListSection checkoutUrl="#oferta" gameCovers={gameCovers} />
        <TestimonialsSection testimonials={testimonials} checkoutUrl="#oferta" />
        <div className="flex justify-center py-8 bg-background">
          <Image
            src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
            alt="Mario"
            width={200}
            height={174}
            className="object-contain"
            data-ai-hint="mario character"
          />
        </div>
        <BonusSection checkoutUrl={CHECKOUT_URL} />
        <OfferSection checkoutUrl={CHECKOUT_URL} />
        <UpsellSection checkoutUrl={CHECKOUT_URL_COMBO} />
        <GuaranteeSection />
        <TrustBadgesSection />
        <FaqSection checkoutUrl="#oferta" />
      </main>
      <SiteFooter />
    </div>
  );
}
