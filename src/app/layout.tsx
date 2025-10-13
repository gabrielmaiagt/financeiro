import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Roboto } from 'next/font/google';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://i.postimg.cc'),
  title: 'Jogos Retrô - 100.000 Jogos para Reviver a Nostalgia',
  description: 'Pacote com 100.000 jogos retrô para PC, Android, TV Box e mais. Reviva os clássicos do Super Nintendo, PS1, N64 e muitos outros.',
  openGraph: {
    title: 'Jogos Retrô - 100.000 Jogos para Reviver a Nostalgia',
    description: 'A promoção de Dia das Crianças que vai te fazer voltar no tempo!',
    images: [
      {
        url: 'https://i.postimg.cc/8cZ9q4p5/retro-games-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Personagens de jogos retrô como Mario e Sonic.',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${roboto.variable} scroll-smooth dark`}>
      <head>
        <link rel="preconnect" href="https://i.postimg.cc" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.pixelId = "68ec82b4853c168c07d01042";
              var a = document.createElement("script");
              a.setAttribute("async", "");
              a.setAttribute("defer", "");
              a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
              document.head.appendChild(a);
            `,
          }}
        />
        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-xcod-sck
          data-utmify-prevent-subids
          async
          defer
        ></script>
      </head>
      <body className="font-body antialiased text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
