import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ClickHandler } from "@/components/click-handler";
import { PT_Sans } from 'next/font/google';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});


export const metadata: Metadata = {
  metadataBase: new URL('https://i.postimg.cc'),
  title: '100 Receitas para Disco de Arado — Comida da Roça em 15 min',
  description: 'Aprenda a fazer comida da roça em menos de 15 minutos, mesmo que você não saiba cozinhar. Receitas testadas, passo a passo e com ingredientes fáceis.',
  openGraph: {
    title: '100 Receitas para Disco de Arado — Comida da Roça em 15 min',
    description: 'Aprenda a fazer comida da roça em menos de 15 minutos, mesmo que você não saiba cozinhar.',
    images: [
      {
        // <!-- VARIÁVEL: OG_IMAGE_URL -->
        url: 'https://i.postimg.cc/g21GJCb7/e4784f2723ee89857143e0df83379f9e.jpg',
        width: 1200,
        height: 630,
        alt: 'Prato de comida sendo preparado em um disco de arado.',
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
    <html lang="pt-BR" className={`${ptSans.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://i.postimg.cc" />
        <link rel="preconnect" href="https://cdn.utmify.com.br" />
        {/* <!-- UTMify --> */}
        <script dangerouslySetInnerHTML={{ __html: `
          window.pixelId = "68d34b970a9bd29cad8d1da9";
          var a = document.createElement("script");
          a.setAttribute("async", "");
          a.setAttribute("defer", "");
          a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
          document.head.appendChild(a);
        `}} />
        
        {/* <!-- Meta Pixel Code: SEU_PIXEL_META_AQUI --> */}
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
        <ClickHandler />
      </body>
    </html>
  );
}
