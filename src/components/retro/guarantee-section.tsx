import Image from 'next/image';

export function GuaranteeSection() {
  return (
    <section className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="relative bg-card rounded-2xl p-8 text-center shadow-lg border border-primary/20">
           <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-yellow-400 rounded-2xl blur-lg opacity-20"></div>
          
           <div className="relative z-10">
             <div className="flex justify-center mb-6">
                <Image
                    src="https://gamestecnologia.com.br/wp-content/uploads/2024/01/ChatGPT-Image-16-de-mai.-de-2025-17_30_11-2-1-2-300x300.png"
                    alt="Selo de Garantia"
                    width={120}
                    height={120}
                    className="rounded-full"
                    data-ai-hint="guarantee seal"
                />
             </div>
            
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-primary uppercase">
                Garantia Incondicional
            </h2>
            
            <p className="text-lg text-foreground mb-6">
                Sua satisfação é a nossa prioridade. Você tem <span className="font-bold text-foreground">7 dias de garantia total</span> pela plataforma. Mas confiamos tanto no nosso pacote que estendemos essa garantia por <span className="font-bold text-foreground">mais 60 dias</span>.
            </p>
            <div className="bg-background/50 rounded-lg p-4">
                <p className="text-xl font-bold text-foreground">
                    Se você não amar, seu dinheiro está 100% seguro. <span className="text-primary">O risco é todo nosso.</span>
                </p>
            </div>
           </div>
        </div>
      </div>
    </section>
  );
}
