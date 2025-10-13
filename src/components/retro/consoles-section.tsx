import { Button } from "@/components/ui/button";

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
        <h2 className="text-3xl md:text-4xl font-black text-yellow-400 uppercase mb-8">Mais Famosos</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 md:gap-3 max-w-4xl mx-auto mb-10">
          {consoles.map((consoleName, index) => (
            <div key={index} className="bg-gray-700 text-white font-semibold py-2 px-4 rounded-full text-xs sm:text-sm shadow-md">
              {consoleName}
            </div>
          ))}
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white uppercase my-8" style={{ textShadow: '0 2px 4px rgba(255,255,0,0.5)' }}>
          Viva essa nostalgia!
        </h3>
        <Button
          asChild
          size="lg"
          className="w-full max-w-md mx-auto h-16 text-lg sm:text-xl font-bold bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg shadow-green-500/30 transition-transform hover:scale-105"
        >
          <a href={checkoutUrl}>QUERO OS JOGOS RETRÔ POR R$29,90</a>
        </Button>
      </div>
    </section>
  );
}
