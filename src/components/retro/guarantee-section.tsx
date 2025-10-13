import Image from 'next/image';
import { Button } from "@/components/ui/button";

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
           <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-8">
            <div className="flex flex-col items-center">
                <Image src="https://i.postimg.cc/Bv1Ko5w1/mercado-pago-logo.png" alt="Logo Mercado Pago" width={150} height={50} data-ai-hint="Mercado Pago logo" />
                <p className="text-sm text-gray-300 mt-2">Pagamento 100% Seguro</p>
            </div>
            <div className="flex flex-col items-center">
                <Image src="https://i.postimg.cc/d1hN8mGz/pagseguro-logo.png" alt="Logo PagSeguro" width={150} height={50} data-ai-hint="PagSeguro logo"/>
                <p className="text-sm text-gray-300 mt-2">Sua compra protegida</p>
            </div>
           </div>
        </div>
      </div>
    </section>
  );
}
