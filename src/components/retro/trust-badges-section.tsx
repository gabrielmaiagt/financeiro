import { Handshake, Gamepad2, Users } from "lucide-react";

const badges = [
    {
        icon: Handshake,
        title: "GARANTIA MERCADO PAGO!",
        description: "Pagamento 100% Seguro pela maior plataforma de pagamentos online.",
    },
    {
        icon: Handshake,
        title: "GARANTIA PAG SEGURO!",
        description: "Pagamento 100% Seguro pela maior plataforma de pagamentos online.",
    },
    {
        icon: Gamepad2,
        title: "MATERIAL 100% TESTADO E APROVADO!",
        description: "100% Testado e Aprovado por nós, e melhor ainda pelos nossos clientes.",
    },
    {
        icon: Users,
        title: "+ DE 50.000 CLIENTES SATISFEITOS!",
        description: "Somos a Empresa de Games Retrô com a maior taxa de aceitação e avaliação do mercado.",
    }
];

export function TrustBadgesSection() {
    return (
        <section className="py-12 md:py-20 bg-gray-900/50">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {badges.map((badge, index) => (
                        <div key={index} className="flex items-center gap-4 bg-black/30 backdrop-blur-sm border border-secondary/20 rounded-xl p-4 transform transition-transform hover:scale-105 hover:border-secondary/50">
                            <div className="flex-shrink-0 bg-gradient-to-br from-secondary/80 to-purple-800/80 rounded-full p-3 border-2 border-secondary/50">
                                <badge.icon className="size-8 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-base text-yellow-400 uppercase">{badge.title}</h3>
                                <p className="text-sm text-gray-300 mt-1">{badge.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
