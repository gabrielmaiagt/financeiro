import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Como sei se a compra é segura?",
    answer: "Utilizamos as maiores e mais seguras plataformas de pagamento online, como Mercado Pago e PagSeguro. Seus dados estão 100% protegidos."
  },
  {
    question: "Como receberei o material?",
    answer: "O acesso é enviado para o seu e-mail imediatamente após a confirmação do pagamento. Você poderá baixar todo o conteúdo na mesma hora."
  },
  {
    question: "É mensalidade ou paga só uma vez?",
    answer: "Pagamento único! Você paga apenas uma vez e tem acesso vitalício a todos os jogos e futuras atualizações."
  },
  {
    question: "Dá pra salvar os Jogos da onde parou?",
    answer: "Sim! Todos os emuladores possuem a função de salvar o progresso do jogo, para você continuar exatamente de onde parou."
  },
  {
    question: "Posso Instalar em até quantos dispositivos?",
    answer: "Comprando hoje, você ganha o bônus de poder instalar em até 10 dispositivos diferentes."
  },
  {
    question: "Preciso ter algum conhecimento para instalar os Jogos?",
    answer: "Não! Preparamos vídeos tutoriais super simples e diretos para cada dispositivo, guiando você passo a passo na instalação."
  },
  {
    question: "Quais Dispositivos os Games rodam?",
    answer: "Roda em praticamente tudo! TV Box, Celular/Android, Computador, Notebook, SmartTV com Android, e Tablets."
  }
];

type FaqSectionProps = {
  checkoutUrl: string;
};

export function FaqSection({ checkoutUrl }: FaqSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-card">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-12 uppercase text-primary">Perguntas Frequentes</h2>
        <Accordion type="single" collapsible className="w-full mb-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/50">
              <AccordionTrigger className="text-base sm:text-lg text-left font-bold text-card-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-muted-foreground pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="text-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold rounded-lg shadow-lg shadow-secondary/50 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>QUERO OS JOGOS RETRÔ POR R$29,90</a>
            </Button>
        </div>
      </div>
    </section>
  );
}
