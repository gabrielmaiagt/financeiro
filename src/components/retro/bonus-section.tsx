import Image from 'next/image';
import { Button } from "@/components/ui/button";
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Gift } from 'lucide-react';

type BonusSectionProps = {
  checkoutUrl: string;
  mockupImage: ImagePlaceholder;
}

export function BonusSection({ checkoutUrl, mockupImage }: BonusSectionProps) {
  const bonuses = [
    "INSTALAÇÃO EM + 10 DISPOSITIVOS",
    "ACESSO VITALÍCIO",
    "ATUALIZAÇÕES FUTURAS PS3,PS4,PS5",
    "ATUALIZAÇÕES FUTURAS, TODOS XBOX",
    "E MUITO MAIS...",
    "GARANTIA ESTENDIDA"
  ];

  return (
    <section className="py-12 md:py-24 bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="text-center md:text-left">
             <div className="flex justify-center md:hidden mb-8">
              <Image
                src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
                alt="Mario"
                data-ai-hint="mario character"
                width={200}
                height={174}
                className="object-contain"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase mb-4">Bônus</h2>
            <p className="text-lg text-white mb-6">Comprando <span className="text-secondary font-bold">Hoje, mas somente hoje!</span> Vamos dar de BRINDE:</p>
            <div className="space-y-4 mb-8 text-left max-w-md mx-auto md:mx-0">
              {bonuses.map((bonus, index) => (
                <div key={index} className="flex items-center gap-3 bg-gray-700/50 p-3 rounded-lg">
                  <Gift className="size-6 text-yellow-400 flex-shrink-0" />
                  <span className="flex-1 text-sm sm:text-base font-semibold text-white">{bonus}</span>
                </div>
              ))}
            </div>
             <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/30 transition-transform hover:scale-105"
            >
              <a href={checkoutUrl}>QUERO MEUS BÔNUS AGORA</a>
            </Button>
          </div>
          <div className="hidden md:flex justify-center">
            <Image
              src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/Mario-PNG-Download-Image-300x261.png"
              alt="Mario"
              data-ai-hint="mario character"
              width={300}
              height={261}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
