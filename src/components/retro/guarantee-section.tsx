import Image from 'next/image';

export function GuaranteeSection() {
  return (
    <section className="py-12 md:py-24 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center border-4 border-dashed border-yellow-500 rounded-2xl p-6 sm:p-8 md:p-12 bg-gray-800">
           <Image 
            src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/ChatGPT-Image-16-de-mai.-de-2025-17_30_11-2-1-2-300x300.png"
            alt="Selo de garantia estendida" 
            width={120} 
            height={120}
            className="mx-auto mb-6"
            data-ai-hint="guarantee seal"
          />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-yellow-400 uppercase">Garantia Estendida</h2>
          <p className="text-base sm:text-lg text-white mb-8">
            Confiamos tanto no nosso trabalho que além da Garantia de 07 dias, vamos dar de Garantia + 60 dias! Risco zero para você.
          </p>
        </div>
      </div>
    </section>
  );
}
