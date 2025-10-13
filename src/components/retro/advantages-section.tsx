import { CheckCircle } from 'lucide-react';

const advantages = [
  "GARANTIA ESTENDIDA + 60 DIAS", "O MAIOR E MAIS COMPLETO PACOTE", "100 MIL JOGOS", "JOGUE NA TV BOX",
  "JOGUE NO CELULAR/ANDROID", "JOGUE NO COMPUTADOR", "JOGUE NO NOTEBOOK", "JOGUE NA SMARTV/ANDROID",
  "JOGUE NO TABLET", "COMPATÍVEL COM TODOS OS DISPOSITIVOS", "INSTALE EM ATÉ 10 APARELHOS",
  "JOGUE QUANDO E ONDE QUISER", "VÍDEO TUTORIAL PARA CADA DISPOSITIVO", "DIVERSÃO 100% GARANTIDA",
  "100% PURA NOSTALGIA", "COMPATÍVEL COM TODOS OS CONTROLES", "100% TESTADO E APROVADO",
  "100% DE GARANTIA MERCADO PAGO", "100% DE GARANTIA PAG SEGURO", "MAIS DE 50 MIL CLIENTES SATISFEITOS",
  "ACESSO VITALÍCIO", "RECEBE ACESSO NA MESMA HORA", "O PACOTE MAIS EM CONTA DO MERCADO",
  "JOGUE OFFLINE", "SALVE DE ONDE PAROU"
];

export function AdvantagesSection() {
  return (
    <section className="py-12 md:py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase text-center mb-10">Vantagens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 max-w-6xl mx-auto">
          {advantages.map((advantage, index) => (
            <div key={index} className="flex items-center gap-3">
              <CheckCircle className="size-6 text-green-500 flex-shrink-0" />
              <span className="font-semibold text-white text-sm sm:text-base">{advantage}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
