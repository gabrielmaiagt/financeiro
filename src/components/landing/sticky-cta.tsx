"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

type StickyCtaProps = {
  price: string;
  checkoutUrl: string;
};

export function StickyCta({ price, checkoutUrl }: StickyCtaProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show only after scrolling 200px
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    toggleVisibility(); // Initial check

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 p-3 bg-background/80 backdrop-blur-sm border-t border-border/50 md:hidden transition-transform duration-300 ease-out ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex-grow">
          <p className="font-bold text-sm text-foreground">Baixe agora — 100 Receitas</p>
          <p className="text-xs text-muted-foreground">p/ Disco de Arado</p>
        </div>
        <Button asChild className="flex-shrink-0 font-bold" data-fbq-event="purchase">
          <a href={checkoutUrl}>Garantir por {price}</a>
        </Button>
      </div>
    </div>
  );
}
