import { Button } from "@/components/ui/button";
import Image from "next/image";

const consoles = [
  "Super Nintendo", "Nintendo 64", "Nintendo Ds", "Nintendinho", "Game Boy", "Game Boy Color",
  "Wonder Swan Color", "Game Boy Advance", "Dreamcast", "Arcade", "Atari 2600", "Atari 5200",
  "Atari 7800", "Jaguar", "3do", "Gba", "Gbc", "Vectrex", "Wswanc", "Lynx", "Atomiswave",
  "Naomi", "Sfc", "Play Station 01", "Play Station 02", "Atari", "Mega Drive", "Master System",
  "Psp", "Turbo Grafx", "Fliperama", "Neo Geo", "Mame", "Fba", "Game Cube", "Game Gear",
  "Intellivision", "Sega 32x", "Sega CD", "Super Grafx", "Colecovision", "Sg1000", "Virtualboy",
  "Ngpc", "Lutro", "Fbneo", "Pinballfx3", "E muito mais…"
];

type ConsolesSectionProps = {
  checkoutUrl: string;
};

export function ConsolesSection({ checkoutUrl }: ConsolesSectionProps) {
  return (
    <section className="py-12 md:py-20 bg-gray-800">
      <div className="container mx-auto px-4 text-center">
        
        <div className="flex justify-center mb-8 md:mb-12">
            <Image 
                src="https://i.postimg.cc/zvKBtpJD/os-games-ajudam-no-desenvolvimento.jpg"
                alt="Montagem de personagens de video game"
                width={700}
                height={200}
                className="rounded-lg shadow-lg w-full max-w-3xl object-cover"
                data-ai-hint="retro games montage"
            />
        </div>

        <div className="max-w-3xl mx-auto mb-12 text-white">
          <h3 className="text-3xl md:text-4xl font-black uppercase text-yellow-400 shine-effect bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 bg-clip-text text-transparent">
            São <span className="text-secondary">100.000</span> Jogos Retrô!
          </h3>
          <p className="text-lg md:text-xl mt-2 text-gray-300">Você nunca mais vai precisar comprar jogos na sua vida!</p>
          <div className="mt-6 bg-gray-900/50 border border-secondary/50 rounded-xl p-4 max-w-lg mx-auto">
            <p className="font-bold text-lg text-white">Somente hoje você leva <span className="text-yellow-400">BÔNUS ESPECIAIS</span></p>
            <p className="text-sm mt-2 text-gray-400">Você recebe o Acesso na mesma hora após confirmação do pagamento!</p>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase mb-8 shine-effect bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300">Mais Famosos</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 max-w-4xl mx-auto mb-10">
          {consoles.map((consoleName, index) => (
            <div key={index} className="bg-gray-700 text-white font-semibold py-2 px-4 rounded-full text-xs sm:text-sm shadow-md">
              {consoleName}
            </div>
          ))}
        </div>

        <div className="flex justify-center my-8 md:my-12">
          <Image
            src="https://gamestecnologia.com.br/wp-content/uploads/2025/09/fotor_2023-4-28_1_32_18-768x354-1-300x138.webp"
            alt="Vários consoles de videogame antigos"
            width={300}
            height={138}
            className="rounded-lg shadow-lg"
            data-ai-hint="retro consoles"
          />
        </div>

        <h3 className="text-4xl md:text-5xl font-black text-white uppercase my-8" style={{ textShadow: '0 2px 4px rgba(255,255,0,0.5)' }}>
          Viva essa nostalgia!
        </h3>
        <Button
          asChild
          size="lg"
          className="w-full sm:w-auto h-16 text-lg sm:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/50 transition-transform hover:scale-105 animate-pulse"
        >
          <a href={checkoutUrl}>QUERO OS JOGOS RETRÔ POR R$29,90</a>
        </Button>
      </div>
    </section>
  );
}
