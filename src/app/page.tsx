import { HeroSection } from '@/components/retro/hero-section';
import { ConsolesSection } from '@/components/retro/consoles-section';
import { AdvantagesSection } from '@/components/retro/advantages-section';
import { BonusSection } from '@/components/retro/bonus-section';
import { TestimonialsSection } from '@/components/retro/testimonials-section';
import { FaqSection } from '@/components/retro/faq-section';
import { SiteFooter } from '@/components/retro/footer';
import { GameListSection } from '@/components/retro/game-list-section';
import { UpsellSection } from '@/components/retro/upsell-section';
import { GuaranteeSection } from '@/components/retro/guarantee-section';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { OfferSection } from '@/components/retro/offer-section';

// --- VARIÁVEIS ---
const CHECKOUT_URL = "https://seguropagamentos.com.br/arado"; // Substituir pelo link de checkout principal
const CHECKOUT_URL_COMBO = "#"; // Substituir pelo link de checkout do combo
// -----------------

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'retro-hero');
  const mockupImage = PlaceHolderImages.find(p => p.id === 'retro-mockup');
  const testimonials = PlaceHolderImages.filter(p => p.id.startsWith('testimonial-'));
  const gameCovers = PlaceHolderImages.filter(p => p.id.startsWith('game-cover-'));

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/50 to-gray-900">
      <main className="flex-1">
        <HeroSection 
          checkoutUrl={CHECKOUT_URL}
          heroImage={heroImage!}
        />
        <ConsolesSection checkoutUrl="#oferta" />
        <AdvantagesSection checkoutUrl="#oferta" />
        <BonusSection checkoutUrl="#oferta" mockupImage={mockupImage!} />
        <GameListSection checkoutUrl="#oferta" gameCovers={gameCovers} />
        <TestimonialsSection testimonials={testimonials} checkoutUrl="#oferta" />
        <OfferSection checkoutUrl={CHECKOUT_URL} />
        <UpsellSection checkoutUrl={CHECKOUT_URL_COMBO} />
        <GuaranteeSection />
        <FaqSection checkoutUrl="#oferta" />
      </main>
      <SiteFooter />
    </div>
  );
}
