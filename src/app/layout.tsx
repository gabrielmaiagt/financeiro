import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { SoundProvider } from '@/providers/SoundProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Financeiro',
  description: 'Divisão automática de lucro entre Cabral, Biel e Soares',
  icons: {
    icon: 'https://i.postimg.cc/pXNP3jg0/logo-pix-icone-1024.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={inter.className}>
        <FirebaseClientProvider>
          <SoundProvider>
            {children}
          </SoundProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
