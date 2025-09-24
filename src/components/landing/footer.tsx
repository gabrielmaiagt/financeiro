"use client";

import * as React from 'react';

type SiteFooterProps = {
  whatsappUrl: string;
};

export function SiteFooter({ whatsappUrl }: SiteFooterProps) {
  const [currentYear, setCurrentYear] = React.useState(new Date().getFullYear());

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
        <p className="text-center sm:text-left">© {currentYear} Cozinha da Roça. Todos os direitos reservados.</p>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <a href="#offer-section" className="hover:text-primary transition-colors">Termos</a>
          <a href="#offer-section" className="hover:text-primary transition-colors">Privacidade</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Suporte</a>
        </div>
      </div>
    </footer>
  );
}
