import { ShieldCheck } from 'lucide-react';

export function GuaranteeSection() {
  return (
    <section className="py-12 md:py-24 bg-gray-900">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="relative bg-black/50 border border-yellow-500/30 rounded-2xl p-8 text-center shadow-lg shadow-yellow-500/10">
           <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-amber-400 rounded-2xl blur-lg opacity-20"></div>
          
           <div className="relative z-10">
             <div className="flex justify-center mb-6">
                <div className="bg-yellow-500/10 border-2 border-yellow-500/50 rounded-full p-4">
                    <ShieldCheck className="size-12 text-yellow-400" />
                </div>
             </div>
            
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-yellow-400 uppercase">
                Garantia Incondicional
            </h2>
            
            <p className="text-lg text-white mb-6">
                Sua satisfação é a nossa prioridade. Você tem <span className="font-bold text-yellow-300">7 dias de garantia total</span> pela plataforma. Mas confiamos tanto no nosso pacote que estendemos essa garantia por <span className="font-bold text-yellow-300">mais 60 dias</span>.
            </p>
            <div className="bg-gray-800/50 rounded-lg p-4">
                <p className="text-xl font-bold text-white">
                    Se você não amar, seu dinheiro está 100% seguro. <span className="text-yellow-400">O risco é todo nosso.</span>
                </p>
            </div>
           </div>
        </div>
      </div>
    </section>
  );
}
