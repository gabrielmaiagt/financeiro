import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ClickHandler } from "@/components/click-handler";

export const metadata: Metadata = {
  title: '100 Receitas para Disco de Arado — Comida da Roça em 15 min',
  description: 'Aprenda a fazer comida da roça em menos de 15 minutos, mesmo que você não saiba cozinhar. Receitas testadas, passo a passo e com ingredientes fáceis.',
  openGraph: {
    title: '100 Receitas para Disco de Arado — Comida da Roça em 15 min',
    description: 'Aprenda a fazer comida da roça em menos de 15 minutos, mesmo que você não saiba cozinhar.',
    images: [
      {
        // <!-- VARIÁVEL: OG_IMAGE_URL -->
        url: 'https://picsum.photos/seed/roca-og/1200/630',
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
    <html lang="pt-BR" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
        
        {/* <!-- UTMify --> */}
        <script dangerouslySetInnerHTML={{ __html: `
          window.pixelId = "68d34b970a9bd29cad8d1da9";
          var a = document.createElement("script");
          a.setAttribute("async", "");
          a.setAttribute("defer", "");
          a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
          document.head.appendChild(a);
        `}} />

        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-xcod-sck
          data-utmify-prevent-subids
          async
          defer
        ></script>
        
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
