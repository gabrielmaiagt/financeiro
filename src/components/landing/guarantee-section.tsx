import Image from 'next/image';
import { Button } from "@/components/ui/button";

type GuaranteeSectionProps = {
  checkoutUrl: string;
};

export function GuaranteeSection({ checkoutUrl }: GuaranteeSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center border-2 border-dashed border-primary/50 rounded-2xl p-8 md:p-12 bg-primary/5">
          <Image 
            src="https://i.postimg.cc/sgWgpjmz/Selo-de-Garantia-de-7-Dias-PNG-Transparente-Sem-Fundo-1.png" 
            alt="Selo de garantia de 7 dias" 
            width={100} 
            height={100}
            className="mx-auto mb-6"
            data-ai-hint="guarantee seal"
          />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Garantia incondicional de 7 dias</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Se dentro de 7 dias você sentir que as receitas não te ajudaram a cozinhar mais rápido e gostoso no disco, devolvemos 100% do seu dinheiro. Sem perguntas.
          </p>
          <Button asChild size="lg" variant="ghost" className="text-primary hover:bg-primary/10 hover:text-primary h-12 text-lg" data-fbq-event="purchase">
            <a href={checkoutUrl}>Quero arriscar zero</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
