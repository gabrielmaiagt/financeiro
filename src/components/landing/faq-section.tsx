import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

type FaqSectionProps = {
  checkoutUrl: string;
  whatsappUrl: string;
};

const faqs = [
  {
    question: "Funciona em qualquer disco?",
    answer: "Sim. As receitas foram testadas em discos comuns de arado (aço). Serve para fogão a lenha, fogo a gás ou carvão."
  },
  {
    question: "Recebo por onde?",
    answer: "Logo após a compra, você recebe um e-mail com o link para baixar o PDF no seu celular, computador ou tablet."
  },
  {
    question: "É para iniciantes?",
    answer: "Totalmente. Instruções simples, ingredientes fáceis e tempo de preparo curto."
  },
  {
    question: "Tem suporte?",
    answer: "Sim, tire dúvidas pelo WhatsApp."
  },
];

export function FaqSection({ checkoutUrl, whatsappUrl }: FaqSectionProps) {
  const isScrollLink = checkoutUrl.startsWith('#');
  
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">Dúvidas Frequentes</h2>
        <Accordion type="single" collapsible className="w-full mb-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="h-14 text-lg font-bold" data-fbq-event={!isScrollLink ? "purchase" : undefined}>
            <a href={checkoutUrl}>Quero as 100 receitas</a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="h-14 text-lg font-bold">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2"/>
              Falar no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
