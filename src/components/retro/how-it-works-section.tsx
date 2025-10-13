
import { ShoppingCart, Mail, Link, Download, Play, Save, CheckCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShoppingCart,
    title: "Compra Aprovada",
    description: "Você paga por Pix/Cartão e recebe o e-mail de acesso automaticamente.",
  },
  {
    icon: Link,
    title: "Acesso aos Links",
    description: "Enviamos links espelhados (Drive + Mirror) para evitar lentidão no download.",
  },
  {
    icon: Download,
    title: "Download Inteligente",
    description: "Baixe por console (ex.: SNES, N64) para não lotar seu dispositivo de uma só vez.",
  },
  {
    icon: CheckCircle,
    title: "Extração Simples",
    description: "Arquivos em .zip/.7z; extraia para uma pasta 'JogosRetro/CONSOLE' e pronto.",
  },
  {
    icon: Play,
    title: "Abra no Emulador",
    description: "Execute o emulador indicado no tutorial, selecione a ROM do jogo e divirta-se.",
  },
  {
    icon: Save,
    title: "Salvar e Continuar",
    description: "Use 'Save State' ou o save do próprio jogo para continuar de onde parou.",
  }
];

type HowItWorksSectionProps = {
  checkoutUrl: string;
};

export function HowItWorksSection({ checkoutUrl }: HowItWorksSectionProps) {
  return (
    <section className="py-12 md:py-24 bg-card">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-primary uppercase">
            Como funciona (passo a passo)
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mt-2">
            Compre, receba o acesso e jogue em minutos — sem complicação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="bg-background/30 border border-border/50 rounded-xl p-6 flex gap-4 transition-all hover:border-secondary/50 hover:shadow-lg hover:shadow-secondary/10">
              <div className="flex-shrink-0">
                <step.icon className="size-8 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-card-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
