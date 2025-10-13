import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const bonuses = [
  "Acesso Vitalício",
  "Instalação em +10 Dispositivos",
  "Atualizações Futuras (PS, Xbox)",
  "Garantia Estendida de 60 Dias",
];

type BonusSectionProps = {
    checkoutUrl: string;
};

export function BonusSection({ checkoutUrl }: BonusSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-10">Bônus Exclusivos</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
          <div className="space-y-4">
            {bonuses.map((bonus, index) => (
              <div key={index} className="flex items-center gap-3 bg-gray-900/50 p-3 rounded-lg">
                <CheckCircle className="size-6 text-green-500 flex-shrink-0" />
                <span className="font-semibold text-white sm:text-lg">{bonus}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <Image
              src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
              alt="Personagem Mario"
              width={300}
              height={261}
              className="object-contain"
              data-ai-hint="mario character"
            />
          </div>
        </div>
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/30 transition-transform hover:scale-105"
          >
            <a href={checkoutUrl}>QUERO MEU PACOTE COM BÔNUS</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
