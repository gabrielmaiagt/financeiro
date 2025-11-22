import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { SoundProvider } from "@/providers/SoundProvider";

const inter = Inter({ subsets: ["latin"] });

const APP_NAME = "Painel Financeiro";
const APP_DEFAULT_TITLE = "Painel Financeiro";
const APP_TITLE_TEMPLATE = "%s - Painel";
const APP_DESCRIPTION =
  "Divisão automática de lucro entre Cabral, Biel e Soares";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  description: APP_DESCRIPTION,
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_DEFAULT_TITLE,
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: "https://i.postimg.cc/pXNP3jg0/logo-pix-icone-1024.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#26224A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png"></link>
        <meta name="theme-color" content="#26224A" />
      </head>
      <body className={inter.className}>
        <FirebaseClientProvider>
          <SoundProvider>{children}</SoundProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
